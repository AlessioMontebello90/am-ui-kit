/** Un componente di AM UI, come compare nel sommario e nella sua scheda. */
export type CatalogEntry = {
  /** L'ancora della scheda nella pagina, per esempio "button" per #button. */
  id: string;
  number: string;
  name: string;
  description: string;
  ready: boolean;
};

export const BUTTON: CatalogEntry = {
  id: "button",
  number: "01",
  name: "Button",
  description: "Tre varianti, dalla più evidente alla più discreta.",
  ready: true,
};

export const CHIP: CatalogEntry = {
  id: "chip",
  number: "02",
  name: "Chip",
  description: "Si accende e si spegne come un interruttore, con la spunta.",
  ready: true,
};

export const CARD: CatalogEntry = {
  id: "card",
  number: "03",
  name: "Card",
  description: "Un'etichetta, un titolo e quello che serve, tra linee sottili.",
  ready: true,
};

export const TABS: CatalogEntry = {
  id: "tabs",
  number: "04",
  name: "Tabs",
  description: "Pannelli da sfogliare anche con le frecce della tastiera.",
  ready: true,
};

const DIALOG: CatalogEntry = {
  id: "dialog",
  number: "05",
  name: "Dialog",
  description: "Una finestra che trattiene il focus e poi lo restituisce.",
  ready: false,
};

export const CATALOG: CatalogEntry[] = [BUTTON, CHIP, CARD, TABS, DIALOG];
