import { BUTTON, CARD, CHIP, TABS } from "./catalog";
import { ComponentSection } from "./ComponentSection";
// Ogni esempio arriva due volte: come componente, per l'anteprima, e come testo (?raw), per il codice da copiare.
import { ButtonExample } from "./examples/ButtonExample";
import buttonCode from "./examples/ButtonExample.tsx?raw";
import { CardExample } from "./examples/CardExample";
import cardCode from "./examples/CardExample.tsx?raw";
import { ChipExample } from "./examples/ChipExample";
import chipCode from "./examples/ChipExample.tsx?raw";
import { TabsExample } from "./examples/TabsExample";
import tabsCode from "./examples/TabsExample.tsx?raw";

/** Le schede dei componenti pronti. */
export function Showcase() {
  return (
    <>
      <ComponentSection
        entry={BUTTON}
        file="ButtonExample.tsx"
        code={buttonCode}
        preview={<ButtonExample />}
        notes={[
          <>
            È un <code>{"<button>"}</code> vero: si raggiunge con Tab e si preme con Invio o Spazio.
          </>,
          "Il focus da tastiera è un contorno verde a 3px dal bordo, in entrambi i temi.",
          "Il testo di «primary» sul verde arriva a 5,38:1 nel tema chiaro e a 10,08:1 in quello scuro.",
          "Disattivato non si raggiunge con Tab, ma resta leggibile: almeno 4,5:1.",
          <>
            Parte da <code>type="button"</code>: dentro un modulo non lo invia per sbaglio.
          </>,
          "È alto almeno 44px, comodo anche da toccare con il dito.",
        ]}
      />

      <ComponentSection
        entry={CHIP}
        file="ChipExample.tsx"
        code={chipCode}
        preview={<ChipExample />}
        notes={[
          <>
            Usa <code>aria-pressed</code>: gli screen reader dicono se è premuto o no.
          </>,
          "Lo stato si vede anche dalla spunta, non solo dal colore: resta con i colori a contrasto elevato.",
          "È alto 32px, sopra i 24px minimi delle WCAG 2.2 (criterio 2.5.8).",
          "Con «Riduci movimento» la spunta compare senza animazione.",
        ]}
      />

      <ComponentSection
        entry={CARD}
        file="CardExample.tsx"
        code={cardCode}
        preview={<CardExample />}
        notes={[
          <>
            Il titolo è un <code>h3</code>; con <code>headingLevel</code> diventa <code>h2</code> o{" "}
            <code>h4</code>, per seguire l'ordine dei titoli della pagina.
          </>,
          "Si inclina solo con il mouse: con il dito o con «Riduci movimento» resta ferma.",
          "Il riflesso sta sotto il testo: anche nel punto più chiaro il contrasto resta sopra 4,5:1.",
        ]}
      />

      <ComponentSection
        entry={TABS}
        file="TabsExample.tsx"
        code={tabsCode}
        preview={<TabsExample />}
        notes={[
          "Con Tab si entra nella linguetta scelta; un altro Tab porta al pannello, saltando le altre linguette.",
          "Le frecce ← e → passano alla linguetta vicina e la aprono subito, perché il pannello è già pronto; dall'ultima si torna alla prima. Home e Fine (sul Mac Fn + ← e Fn + →) portano alla prima e all'ultima.",
          "Con Alt, Ctrl o Cmd premuti le frecce restano al browser: Alt + ← (Cmd + ← sul Mac) torna ancora alla pagina precedente.",
          <>
            <code>aria-selected</code> dice agli screen reader quale linguetta è scelta; <code>aria-controls</code> e{" "}
            <code>aria-labelledby</code> collegano linguette e pannelli, con id creati da <code>useId</code>: unici
            anche con più Tabs nella stessa pagina.
          </>,
          "La linguetta scelta si riconosce dalla linea spessa, non solo dal colore: è un bordo, e resta con i colori a contrasto elevato.",
          "Con «Riduci movimento» la linea compare senza disegnarsi.",
        ]}
      />
    </>
  );
}
