import { execFileSync } from 'node:child_process';
import { appendFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout } from 'node:timers/promises';

const env = process.env;
const sha = /^[0-9a-f]{40}$/;
const digest = /^sha256:[0-9a-f]{64}$/;
const id = /^[1-9]\d*$/;
const version = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const worker = /^[a-z0-9][a-z0-9-]{0,62}$/;

function requireThat(condition, message) {
  if (!condition) throw new Error(message);
}

function api(path) {
  const { CLOUDFLARE_API_TOKEN, ...ghEnv } = env;
  return JSON.parse(execFileSync('gh', ['api', `repos/${env.GITHUB_REPOSITORY}/${path}`], { encoding: 'utf8', env: ghEnv }));
}

function output(fields) {
  appendFileSync(env.GITHUB_OUTPUT, Object.entries(fields).map(([key, value]) => `${key}=${value}\n`).join(''));
}

function summary(lines) {
  appendFileSync(env.GITHUB_STEP_SUMMARY, `${lines.join('\n')}\n`);
}

function mainDispatch() {
  const owner = env.GITHUB_REPOSITORY_OWNER?.toLowerCase();
  requireThat(owner && env.GITHUB_ACTOR?.toLowerCase() === owner, 'The repository owner must dispatch this workflow.');
  requireThat(env.GITHUB_REF === 'refs/heads/main' && env.GITHUB_RUN_ATTEMPT === '1', 'Dispatch from main as a new run.');
  requireThat(sha.test(env.GITHUB_SHA) && api('git/ref/heads/main').object.sha === env.GITHUB_SHA,
    'Protected main has changed. Dispatch again from its current commit.');
}

function origin(value) {
  const url = new URL(value);
  requireThat(url.origin === value && url.protocol === 'https:' && !url.port && url.hostname.endsWith('.workers.dev'),
    'Expected the exact HTTPS workers.dev origin without a trailing slash.');
  return url;
}

function candidate() {
  mainDispatch();
  origin(env.SITE_URL);
  requireThat(id.test(env.PR_NUMBER), 'Enter a PR number.');
  const pr = api(`pulls/${env.PR_NUMBER}`);
  requireThat(pr.state === 'open' && pr.base.ref === 'main' && pr.head.repo?.full_name === env.GITHUB_REPOSITORY,
    'Preview requires an open same-repository pull request to main.');
  const head = pr.head.sha;
  requireThat(sha.test(head), 'Unexpected candidate commit.');
  const tree = api(`git/commits/${head}`).tree.sha;
  requireThat(sha.test(tree), 'Unexpected candidate tree.');
  output({ head, tree, artifact_name: `braise-dist-${head}-${tree}` });
}

function promotion() {
  mainDispatch();
  if (env.OPERATION === 'rollback') {
    requireThat(version.test(env.ROLLBACK_VERSION_ID), 'Enter the recorded known-good version UUID.');
    return;
  }
  requireThat(env.OPERATION === 'promote', 'Unknown release operation.');
  requireThat(id.test(env.PREVIEW_RUN_ID) && id.test(env.ARTIFACT_ID) && digest.test(env.ARTIFACT_DIGEST),
    'Enter the preview run ID, artifact ID, and sha256-prefixed digest from sign-off.');
  const run = api(`actions/runs/${env.PREVIEW_RUN_ID}`);
  const workflow = api('actions/workflows/preview.yml');
  requireThat(run.workflow_id === workflow.id && run.head_branch === 'main' &&
    run.event === 'workflow_dispatch' && run.run_attempt === 1 && run.conclusion === 'success' &&
    run.actor?.login.toLowerCase() === env.GITHUB_REPOSITORY_OWNER.toLowerCase() &&
    run.head_repository?.full_name === env.GITHUB_REPOSITORY, 'The supplied run is not a successful trusted preview.');
  const artifact = api(`actions/artifacts/${env.ARTIFACT_ID}`);
  const name = /^braise-dist-([0-9a-f]{40})-([0-9a-f]{40})$/.exec(artifact.name);
  requireThat(artifact.expired === false && String(artifact.workflow_run?.id) === env.PREVIEW_RUN_ID &&
    artifact.digest === env.ARTIFACT_DIGEST && name, 'Artifact identity does not match the signed-off preview.');
  const receipt = JSON.parse(readFileSync(join(env.RUNNER_TEMP, 'braise-receipt', 'receipt.json'), 'utf8'));
  requireThat(receipt.runId === env.PREVIEW_RUN_ID && receipt.artifactId === env.ARTIFACT_ID &&
    receipt.digest === env.ARTIFACT_DIGEST && receipt.candidateSha === name[1] && receipt.candidateTree === name[2] &&
    receipt.smokePassed === true && version.test(receipt.workerVersion),
  'The supplied artifact does not match the preview publisher receipt.');
  const mainTree = api(`git/commits/${env.GITHUB_SHA}`).tree.sha;
  requireThat(mainTree === name[2] && api(`git/commits/${name[1]}`).tree.sha === mainTree,
    'The merged tree differs from the reviewed candidate. Preview the changed content again.');
  output({ candidate_sha: name[1], candidate_tree: name[2] });
}

function previewArtifact() {
  const signedDigest = env.ARTIFACT_DIGEST?.startsWith('sha256:') ? env.ARTIFACT_DIGEST : `sha256:${env.ARTIFACT_DIGEST}`;
  const name = /^braise-dist-([0-9a-f]{40})-([0-9a-f]{40})$/.exec(env.ARTIFACT_NAME);
  requireThat(id.test(env.ARTIFACT_ID) && digest.test(signedDigest) && name, 'Invalid preview artifact identity.');
  const artifact = api(`actions/artifacts/${env.ARTIFACT_ID}`);
  requireThat(artifact.expired === false && String(artifact.workflow_run?.id) === env.GITHUB_RUN_ID &&
    artifact.name === env.ARTIFACT_NAME && artifact.digest === signedDigest,
  'Preview artifact does not belong to this run and candidate.');
  return {
    runId: env.GITHUB_RUN_ID,
    artifactId: env.ARTIFACT_ID,
    digest: signedDigest,
    candidateSha: name[1],
    candidateTree: name[2],
  };
}

const routes = [['/', 'fr-CA'], ['/en/', 'en-CA'], ['/en/menu/', 'en-CA']];

function assertAssets(directory, canonical) {
  for (const entry of readdirSync(directory, { withFileTypes: true, recursive: true })) {
    requireThat(entry.isFile() || entry.isDirectory(), 'The artifact contains a link or special file.');
  }
  for (const [route] of routes) {
    const page = readFileSync(join(directory, route, 'index.html'), 'utf8');
    requireThat(page.includes(`rel="canonical" href="${canonical}${route}"`),
      'Artifact canonical origin differs from the production origin.');
  }
  readFileSync(join(directory, '404.html'));
}

function target(phase) {
  const site = origin(env.SITE_URL);
  const deployed = origin(phase === 'preview' ? env.PREVIEW_ORIGIN : env.PRODUCTION_ORIGIN);
  const name = env.CLOUDFLARE_WORKER_NAME;
  requireThat(worker.test(name) && worker.test(env.PREVIEW_WORKER_NAME) && deployed.hostname.split('.')[0] === name,
    'The Worker name does not match its origin.');
  if (phase === 'preview') {
    requireThat(name === env.PREVIEW_WORKER_NAME && deployed.origin !== site.origin &&
      name !== site.hostname.split('.')[0], 'Preview must use its dedicated Worker.');
  } else {
    requireThat(name !== env.PREVIEW_WORKER_NAME && deployed.origin === site.origin,
      'Production must use the canonical Worker and origin.');
  }
  return { name, deployed, site };
}

async function smoke(url, assets) {
  async function fetchPage(route, expected) {
    const response = await fetch(new URL(route, url), { redirect: 'manual', signal: AbortSignal.timeout(8000) });
    requireThat(response.status === expected, `GET ${route} returned ${response.status}; expected ${expected}.`);
    return response;
  }
  for (let attempt = 1; ; attempt++) {
    try {
      let home;
      for (const [route, lang] of routes) {
        const html = await (await fetchPage(route, 200)).text();
        requireThat(html.includes(`<html lang="${lang}"`), `Wrong document language on ${route}.`);
        if (assets) requireThat(html === readFileSync(join(assets, route, 'index.html'), 'utf8'), `Hosted bytes differ on ${route}.`);
        if (route === '/') home = html;
      }
      const asset = home.match(/(?:href|src)="(\/_astro\/[A-Za-z0-9_.-]+)"/)?.[1];
      requireThat(asset, 'No fingerprinted local asset found.');
      const result = await fetchPage(asset, 200);
      if (assets) requireThat(Buffer.from(await result.arrayBuffer()).equals(readFileSync(join(assets, asset))),
        'Hosted asset bytes differ from the approved artifact.');
      await fetchPage('/en/bd05-missing-page/', 404);
      return;
    } catch (error) {
      if (attempt === 6) throw error;
      console.log(`Smoke attempt ${attempt} failed: ${error.message}`);
      await setTimeout(5000);
    }
  }
}

async function deploy(phase) {
  mainDispatch();
  const { name, deployed, site } = target(phase);
  const assets = env.RUNNER_TEMP && join(env.RUNNER_TEMP, 'braise-site');
  const rollback = phase === 'production' && env.OPERATION === 'rollback';
  requireThat(env.CLOUDFLARE_API_TOKEN && /^[0-9a-f]{32}$/i.test(env.CLOUDFLARE_ACCOUNT_ID), 'Missing scoped Cloudflare credentials.');
  let preview;
  if (phase === 'production') {
    requireThat(env.PRODUCTION_ENABLED === 'true', 'Production release has not been enabled in the production environment.');
    promotion();
  } else {
    preview = previewArtifact();
  }
  if (!rollback) assertAssets(assets, site.origin);

  const { GH_TOKEN, ...wranglerEnv } = env;
  const run = (args, options = {}) => execFileSync('pnpm', ['exec', 'wrangler', ...args, '--name', name],
    { ...options, env: wranglerEnv });
  run(rollback ? ['rollback', env.ROLLBACK_VERSION_ID, '--yes'] : ['deploy', '--assets', assets], { stdio: 'inherit' });
  const active = JSON.parse(run(['deployments', 'status', '--json'], { encoding: 'utf8' })).versions;
  requireThat(active?.length === 1 && active[0].percentage === 100 && version.test(active[0].version_id),
    'Could not record the single active Worker version.');
  if (rollback) requireThat(active[0].version_id === env.ROLLBACK_VERSION_ID, 'Requested rollback version is not active.');
  summary([`## ${phase} deployment`, '', `- Origin ${deployed.origin}`, `- Worker version ${active[0].version_id}`,
    `- Workflow run ${env.GITHUB_RUN_ID}`, `- Main commit ${env.GITHUB_SHA}`]);
  await smoke(deployed, rollback ? undefined : assets);
  summary(['- Hosted smoke passed for both locale roots, a deep route, a referenced asset, and HTTP 404.']);
  if (preview) {
    const directory = join(env.RUNNER_TEMP, 'braise-receipt');
    mkdirSync(directory);
    writeFileSync(join(directory, 'receipt.json'), JSON.stringify({
      ...preview, workerVersion: active[0].version_id, smokePassed: true,
    }), { flag: 'wx' });
    summary(['', '## Preview sign-off', '', `- Candidate ${preview.candidateSha}`, `- Tree ${preview.candidateTree}`,
      `- Preview run ID ${preview.runId}`, `- Artifact ID ${preview.artifactId}`, `- Artifact digest ${preview.digest}`]);
  }
}

const command = process.argv[2];
if (command === 'candidate') candidate();
else if (command === 'promotion') promotion();
else if (command === 'deploy-preview') await deploy('preview');
else if (command === 'deploy-production') await deploy('production');
else throw new Error('Unknown hosting command.');
