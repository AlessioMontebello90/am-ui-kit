/** Un componente di AM UI, come compare nel sommario della vetrina. */
export type CatalogEntry = {
  number: string;
  name: string;
  description: string;
  ready: boolean;
};

export const CATALOG: CatalogEntry[] = [
  { number: "01", name: "Button", description: "Tre varianti, dalla più evidente alla più discreta.", ready: true },
  { number: "02", name: "Chip", description: "Si accende e si spegne come un interruttore, con la spunta.", ready: true },
  { number: "03", name: "Card", description: "Un'etichetta, un titolo e quello che serve, tra linee sottili.", ready: true },
  { number: "04", name: "Tabs", description: "Pannelli da sfogliare anche con le frecce della tastiera.", ready: false },
  { number: "05", name: "Dialog", description: "Una finestra che trattiene il focus e poi lo restituisce.", ready: false },
];
