import { useState } from "react";
import { Tabs, type TabItem } from "../components/Tabs/Tabs";

const STYLE_TABS: TabItem[] = [
  {
    id: "colori",
    label: "Colori",
    content: (
      <p>Bianco e nero, con un accento verde bosco.</p>
    ),
  },
  {
    id: "caratteri",
    label: "Caratteri",
    content: (
      <p>Titoli in Fraunces, testi in Instrument Sans.</p>
    ),
  },
  {
    id: "linee",
    label: "Linee",
    content: (
      <p>Linee sottili al posto delle ombre, angoli vivi.</p>
    ),
  },
];

export function TabsExample() {
  const [selected, setSelected] = useState("colori");

  return (
    <Tabs
      label="Lo stile di AM UI"
      tabs={STYLE_TABS}
      selected={selected}
      onSelect={setSelected}
    />
  );
}
