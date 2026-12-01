export type Locale = "fr" | "en";

export type Localized<T> = Record<Locale, T>;

type PageMetadata = {
  title: string;
  description: string;
};

type CategoryLabels = Record<"starters" | "mains" | "desserts", string>;

type SiteCopy = {
  siteName: string;
  metadata: Record<"home" | "menu" | "visit", PageMetadata>;
  nav: {
    home: string;
    menu: string;
    visit: string;
    reserve: string;
    languageSwitch: string;
    skipToContent: string;
  };
  demoNotice: string;
  home: {
    eyebrow: string;
    heading: string;
    lead: string;
    introduction: string;
    primaryAction: string;
    foodHeading: string;
    foodBody: string;
    wineHeading: string;
    wineBody: string;
    wineAction: string;
    visitHeading: string;
    area: string;
    hoursLabel: string;
    hours: string;
    visitAction: string;
    imageAlt: {
      room: string;
      squash: string;
      wine: string;
    };
  };
  menu: {
    title: string;
    season: string;
    priceNote: string;
    categoryLabels: CategoryLabels;
    wineHeading: string;
    wineBody: string;
    reserveAction: string;
  };
  visit: {
    title: string;
    introduction: string;
    neighborhood: string;
    hoursLabel: string;
    hours: string;
    reservationHeading: string;
    reservationDescription: string;
    returnToMenu: string;
  };
  notFound: {
    title: string;
    description: string;
    frenchHome: string;
    englishHome: string;
  };
};

export const siteCopy: Localized<SiteCopy> = {
  fr: {
    siteName: "Braise d’Aulne",
    metadata: {
      home: {
        title: "Braise d’Aulne — un soir à Verdun",
        description:
          "Cuisine de saison au feu de bois, vins nature et soirée de quartier à Verdun, Montréal.",
      },
      menu: {
        title: "Menu de saison — Braise d’Aulne",
        description:
          "Découvrez notre menu d’automne, cuisiné au feu de bois, et quelques vins nature choisis pour la table.",
      },
      visit: {
        title: "Visiter Braise d’Aulne — Verdun, Montréal",
        description:
          "Les informations de visite et le passage de démonstration vers la réservation de Braise d’Aulne, à Verdun.",
      },
    },
    nav: {
      home: "Accueil",
      menu: "Menu",
      visit: "Visite",
      reserve: "Réserver",
      languageSwitch: "English",
      skipToContent: "Passer au contenu",
    },
    demoNotice:
      "Restaurant fictif · Site de démonstration · Prix et horaires indicatifs",
    home: {
      eyebrow: "",
      heading: "À table, à Verdun.",
      lead: "Cuisine de saison au feu de bois et vins nature.",
      introduction:
        "Une table de quartier pour les soirs où l’on a envie de s’attarder.",
      primaryAction: "Voir le menu",
      foodHeading: "Le feu, au fil des saisons.",
      foodBody:
        "Des légumes de saison, des cuissons à la braise et des assiettes à partager.",
      wineHeading: "Des vins vivants.",
      wineBody:
        "Des cuvées choisies pour leur fraîcheur, leur caractère et le plaisir de les boire à table.",
      wineAction: "Découvrir les vins",
      visitHeading: "Passez nous voir.",
      area: "Verdun, Montréal",
      hoursLabel: "Horaires indicatifs",
      hours: "Du mercredi au dimanche, de 17 h à 22 h",
      visitAction: "Préparer votre visite",
      imageAlt: {
        room: "Salle intime de Braise d’Aulne, banquette olive et tables de noyer sous la lumière des appliques.",
        squash:
          "Courge rôtie au feu, garnie de beurre noisette, sauge croustillante et graines de courge.",
        wine: "Un verre de vin rouge servi à table dans la salle à manger de Braise d’Aulne.",
      },
    },
    menu: {
      title: "Menu de saison.",
      season: "Carte d’automne",
      priceNote: "Prix indicatifs en dollars canadiens.",
      categoryLabels: {
        starters: "Entrées",
        mains: "Plats",
        desserts: "Desserts",
      },
      wineHeading: "Vins nature",
      wineBody:
        "Une sélection qui évolue au fil des arrivages. Voici quelques styles que nous aimons servir à table.",
      reserveAction: "Envie de passer à table?",
    },
    visit: {
      title: "Passez nous voir.",
      introduction:
        "Pour un souper à deux ou une longue soirée entre amis, Braise d’Aulne vous accueille à Verdun autour d’une cuisine de saison et du feu de bois.",
      neighborhood: "Verdun, Montréal",
      hoursLabel: "Horaires indicatifs",
      hours: "Du mercredi au dimanche, de 17 h à 22 h",
      reservationHeading: "Réservations (démo)",
      reservationDescription:
        "Dans ce site de démonstration, Réserver montre le passage vers une plateforme externe. Aucune réservation n’est prise ni transmise.",
      returnToMenu: "Découvrir le menu",
    },
    notFound: {
      title: "Cette page n’est pas à la carte.",
      description:
        "L’adresse a peut-être changé. Retrouvez Braise d’Aulne depuis l’une ou l’autre page d’accueil.",
      frenchHome: "Accueil · français",
      englishHome: "Accueil · anglais",
    },
  },
  en: {
    siteName: "Braise d’Aulne",
    metadata: {
      home: {
        title: "Braise d’Aulne — An evening in Verdun",
        description:
          "Seasonal wood-fired cooking, natural wines and a neighbourhood evening in Verdun, Montréal.",
      },
      menu: {
        title: "Seasonal menu — Braise d’Aulne",
        description:
          "Explore our autumn menu, cooked over a wood fire, and a few natural wines chosen for the table.",
      },
      visit: {
        title: "Visit Braise d’Aulne — Verdun, Montréal",
        description:
          "Visit information and the demonstration reservation handoff for Braise d’Aulne in Verdun.",
      },
    },
    nav: {
      home: "Home",
      menu: "Menu",
      visit: "Visit",
      reserve: "Reserve",
      languageSwitch: "Français",
      skipToContent: "Skip to content",
    },
    demoNotice:
      "Fictional restaurant · Demonstration site · Sample prices and hours",
    home: {
      eyebrow: "",
      heading: "At the table in Verdun.",
      lead: "Seasonal wood-fired cooking and natural wines.",
      introduction:
        "A neighbourhood table for evenings when you feel like lingering.",
      primaryAction: "View the menu",
      foodHeading: "Fire, through the seasons.",
      foodBody:
        "Seasonal vegetables, ember-cooked dishes and plates to share.",
      wineHeading: "Wines full of life.",
      wineBody:
        "Bottles chosen for their freshness, character and the pleasure of sharing them at the table.",
      wineAction: "Explore the wines",
      visitHeading: "Come by and see us.",
      area: "Verdun, Montréal",
      hoursLabel: "Sample hours",
      hours: "Wednesday to Sunday · 5 to 10 pm",
      visitAction: "Plan your visit",
      imageAlt: {
        room: "Intimate dining room at Braise d’Aulne, with an olive banquette and walnut tables beneath amber wall lights.",
        squash:
          "Wood-fired squash topped with brown butter, crisp sage and pumpkin seeds.",
        wine: "A glass of red wine being poured at a table in Braise d’Aulne’s dining room.",
      },
    },
    menu: {
      title: "Seasonal menu.",
      season: "Autumn menu",
      priceNote: "Sample prices in Canadian dollars.",
      categoryLabels: {
        starters: "Starters",
        mains: "Main courses",
        desserts: "Desserts",
      },
      wineHeading: "Natural wines",
      wineBody:
        "A selection that changes as new bottles arrive. Here are a few styles we love to bring to the table.",
      reserveAction: "Join us at the table",
    },
    visit: {
      title: "Come by and see us.",
      introduction:
        "For dinner for two or a long evening with friends, Braise d’Aulne welcomes you to Verdun for seasonal cooking over a wood fire.",
      neighborhood: "Verdun, Montréal",
      hoursLabel: "Sample hours",
      hours: "Wednesday to Sunday · 5 to 10 pm",
      reservationHeading: "Reservations (demo)",
      reservationDescription:
        "On this demonstration site, Reserve represents a handoff to an external booking platform. No reservation is taken or sent.",
      returnToMenu: "Explore the menu",
    },
    notFound: {
      title: "This page isn’t on the menu.",
      description:
        "The address may have changed. Find Braise d’Aulne from either home page.",
      frenchHome: "Home · French",
      englishHome: "Home · English",
    },
  },
};
