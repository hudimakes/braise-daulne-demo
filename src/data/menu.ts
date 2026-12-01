import type { Localized } from "./site";

export type DishCategory = "starters" | "mains" | "desserts";

export type Dish = {
  id: string;
  category: DishCategory;
  priceCents: number;
  name: Localized<string>;
  description: Localized<string>;
};

export type WineHighlight = {
  id: string;
  name: Localized<string>;
  note: Localized<string>;
};

export const dishes: Dish[] = [
  {
    id: "roasted-squash",
    category: "starters",
    priceCents: 1700,
    name: { fr: "Courge rôtie au feu", en: "Wood-fired squash" },
    description: {
      fr: "Beurre noisette, sauge croustillante et graines de courge",
      en: "Brown butter, crisp sage and pumpkin seeds",
    },
  },
  {
    id: "braised-leeks",
    category: "starters",
    priceCents: 1600,
    name: { fr: "Poireaux à la braise", en: "Ember-roasted leeks" },
    description: {
      fr: "Crème de haricots blancs, noisettes et citron confit",
      en: "White bean cream, hazelnuts and preserved lemon",
    },
  },
  {
    id: "beef-tartare",
    category: "starters",
    priceCents: 2100,
    name: { fr: "Tartare de bœuf", en: "Beef tartare" },
    description: {
      fr: "Échalotes, câpres et pain grillé",
      en: "Shallots, capers and grilled bread",
    },
  },
  {
    id: "eastern-townships-trout",
    category: "mains",
    priceCents: 3600,
    name: { fr: "Truite des Cantons", en: "Eastern Townships trout" },
    description: {
      fr: "Pommes de terre écrasées, oseille et beurre blanc",
      en: "Smashed potatoes, sorrel and beurre blanc",
    },
  },
  {
    id: "roast-guinea-fowl",
    category: "mains",
    priceCents: 3900,
    name: { fr: "Pintade rôtie à la braise", en: "Ember-roasted guinea fowl" },
    description: {
      fr: "Céleri-rave, champignons et jus de volaille",
      en: "Celeriac, mushrooms and a pan jus",
    },
  },
  {
    id: "mushroom-pasta",
    category: "mains",
    priceCents: 2900,
    name: { fr: "Pâtes fraîches aux champignons", en: "Fresh mushroom pasta" },
    description: {
      fr: "Pleurotes, oignons caramélisés et vieux cheddar",
      en: "Oyster mushrooms, caramelized onions and aged cheddar",
    },
  },
  {
    id: "buckwheat-cake",
    category: "desserts",
    priceCents: 1300,
    name: { fr: "Gâteau au sarrasin", en: "Buckwheat cake" },
    description: {
      fr: "Crème fraîche et miel de fleurs sauvages",
      en: "Crème fraîche and wildflower honey",
    },
  },
  {
    id: "poached-pear",
    category: "desserts",
    priceCents: 1200,
    name: { fr: "Poire pochée", en: "Poached pear" },
    description: {
      fr: "Crème à la vanille et sablé aux noisettes",
      en: "Vanilla cream and hazelnut shortbread",
    },
  },
];

export const wineHighlights: WineHighlight[] = [
  {
    id: "gamay",
    name: { fr: "Gamay", en: "Gamay" },
    note: {
      fr: "Rouge léger, cerise et poivre",
      en: "Light red, with cherry and pepper",
    },
  },
  {
    id: "chenin-blanc",
    name: { fr: "Chenin blanc", en: "Chenin blanc" },
    note: {
      fr: "Blanc vif, pomme et agrumes",
      en: "Bright white, with apple and citrus",
    },
  },
  {
    id: "pinot-gris-maceration",
    name: { fr: "Macération de pinot gris", en: "Macerated Pinot Gris" },
    note: {
      fr: "Vin ambré, orange et thé",
      en: "Amber wine, with orange and tea",
    },
  },
];
