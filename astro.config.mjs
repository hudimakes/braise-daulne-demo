import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

const defaultSiteUrl = 'https://braise-daulne.invalid';

/** @param {string} value @returns {string} */
function getSiteOrigin(value) {
  if (value.trim() !== value) {
    throw new Error('SITE_URL must not contain surrounding whitespace.');
  }

  /** @type {URL} */
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error('SITE_URL must be a valid HTTPS origin.');
  }

  if (
    url.protocol !== 'https:' ||
    url.pathname !== '/' ||
    url.search !== '' ||
    url.hash !== '' ||
    url.username !== '' ||
    url.password !== ''
  ) {
    throw new Error(
      'SITE_URL must be an HTTPS origin without a path, query, fragment, or credentials.',
    );
  }

  return url.origin;
}

const site = getSiteOrigin(process.env.SITE_URL ?? defaultSiteUrl);

export default defineConfig({
  site,
  output: 'static',
  build: {
    format: 'directory',
  },
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});
