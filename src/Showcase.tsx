import { BUTTON, CARD, CHIP } from "./catalog";
import { ComponentSection } from "./ComponentSection";
// Ogni esempio arriva due volte: come componente, per l'anteprima, e come testo (?raw), per il codice da copiare.
import { ButtonExample } from "./examples/ButtonExample";
import buttonCode from "./examples/ButtonExample.tsx?raw";
import { CardExample } from "./examples/CardExample";
import cardCode from "./examples/CardExample.tsx?raw";
import { ChipExample } from "./examples/ChipExample";
import chipCode from "./examples/ChipExample.tsx?raw";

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
    </>
  );
}
