import { useState } from "react";
import { Button, type ButtonVariant } from "./components/Button/Button";

type VariantExample = {
  variant: ButtonVariant;
  label: string;
  use: string;
};

const EXAMPLES: VariantExample[] = [
  { variant: "primary", label: "Salva", use: "L'azione principale: una sola per schermata." },
  { variant: "secondary", label: "Annulla", use: "Le azioni alternative, accanto a quella principale." },
  { variant: "quiet", label: "Leggi le note", use: "Le azioni minori, che non devono distrarre dal testo." },
];

/** Prima prova del Button: ogni variante, attiva e disattivata. La vetrina completa arriva nella tappa 5. */
export function ButtonDemo() {
  const [pressed, setPressed] = useState<VariantExample | null>(null);

  return (
    <section className="specimen" aria-labelledby="button-title">
      <p className="kicker">Componente 01</p>
      <h2 id="button-title">Button</h2>
      <p className="specimen__intro">
        Tre varianti, dalla più evidente alla più discreta. Provale con il mouse e con la tastiera: Tab per
        spostarti, Invio o Spazio per premere.
      </p>

      <ul className="specimen__list">
        {EXAMPLES.map((example) => (
          <li className="specimen__row" key={example.variant}>
            <div className="specimen__text">
              <code>variant="{example.variant}"</code>
              <p>{example.use}</p>
            </div>
            <div className="specimen__states">
              <div className="specimen__state">
                <Button variant={example.variant} onClick={() => setPressed(example)}>
                  {example.label}
                </Button>
                <span className="specimen__caption" aria-hidden="true">
                  Attivo
                </span>
              </div>
              <div className="specimen__state">
                <Button variant={example.variant} disabled>
                  {example.label}
                </Button>
                <span className="specimen__caption" aria-hidden="true">
                  Disattivato
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <p className="specimen__status" role="status">
        {pressed ? `Hai premuto «${pressed.label}», variante ${pressed.variant}.` : "Nessun pulsante premuto."}
      </p>
    </section>
  );
}
