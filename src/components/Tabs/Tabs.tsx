import { useId, useRef, type ComponentProps, type KeyboardEvent, type ReactNode } from "react";
import "./Tabs.css";

/** Una linguetta e il suo pannello. */
export type TabItem = {
  /** Distingue la linguetta: è il valore di selected e quello che arriva a onSelect. Fa anche da key. */
  id: string;
  /** Il testo della linguetta. */
  label: string;
  /** Il contenuto del pannello: testo, componenti, quello che serve. */
  content: ReactNode;
};

// Omit toglie due props native del <div>: onSelect, che lì ha un altro significato, e children,
// perché il contenuto arriva da tabs.
type TabsProps = Omit<ComponentProps<"div">, "onSelect" | "children"> & {
  /** Il nome della lista, letto dagli screen reader: dice di cosa parlano i pannelli. */
  label: string;
  /** Le linguette, nell'ordine in cui compaiono. */
  tabs: TabItem[];
  /** L'id della linguetta scelta. Lo decide chi usa le Tabs, che di solito lo cambia in onSelect. */
  selected: string;
  /** Riceve l'id della linguetta scelta, con un clic o con la tastiera. */
  onSelect: (id: string) => void;
};

// Dove porta un tasto, partendo dalla linguetta con il focus; undefined se il tasto non riguarda le Tabs.
// Le frecce girano in tondo: il resto della divisione (%) porta dall'ultima alla prima e viceversa.
function nextIndex(key: string, index: number, count: number): number | undefined {
  switch (key) {
    case "ArrowRight":
      return (index + 1) % count;
    case "ArrowLeft":
      return (index - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return undefined;
  }
}

export function Tabs({ label, tabs, selected, onSelect, className, ...rest }: TabsProps) {
  // Un prefisso unico per gli id: due Tabs nella stessa pagina non si confondono.
  const baseId = useId();
  // Le linguette nel DOM, per spostare il focus con le frecce.
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const found = tabs.findIndex((tab) => tab.id === selected);
  // Se selected non corrisponde a nessuna linguetta vale la prima: una deve sempre essere raggiungibile con Tab.
  const selectedIndex = found === -1 ? 0 : found;
  const classes = ["am-tabs", className].filter(Boolean).join(" ");

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    // Con Alt, Ctrl o Cmd i tasti restano al browser: Alt + ← (Cmd + ← sul Mac) torna alla pagina precedente.
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    const next = nextIndex(event.key, index, tabs.length);
    if (next === undefined) return;

    // Frecce, Home e Fine non devono anche far scorrere la pagina.
    event.preventDefault();
    tabRefs.current[next]?.focus();
    onSelect(tabs[next].id);
  }

  return (
    <div {...rest} className={classes}>
      <div className="am-tabs__list" role="tablist" aria-label={label}>
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${index}`}
            className="am-tabs__tab"
            aria-selected={index === selectedIndex}
            aria-controls={`${baseId}-panel-${index}`}
            // Roving tabindex: solo la linguetta scelta è nel giro del tasto Tab, alle altre si arriva con le frecce.
            tabIndex={index === selectedIndex ? 0 : -1}
            onClick={() => onSelect(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${baseId}-panel-${index}`}
          className="am-tabs__panel"
          aria-labelledby={`${baseId}-tab-${index}`}
          // Il pannello è la tappa successiva del tasto Tab, anche quando dentro c'è solo testo.
          tabIndex={0}
          hidden={index !== selectedIndex}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
