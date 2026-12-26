import { useState } from "react";
import { CATALOG } from "./catalog";
import { Card } from "./components/Card/Card";
import { Chip } from "./components/Chip/Chip";

/** Prova di Chip e Card: i chip filtrano il sommario dei componenti. La vetrina completa arriva nella tappa 5. */
export function ChipCardDemo() {
  const [showReady, setShowReady] = useState(true);
  const [showPlanned, setShowPlanned] = useState(true);
  const visible = CATALOG.filter((entry) => (entry.ready ? showReady : showPlanned));

  return (
    <section className="specimen" aria-labelledby="chip-card-title">
      <p className="kicker">Componenti 02 e 03</p>
      <h2 id="chip-card-title">Chip e Card</h2>
      <p className="specimen__intro">
        I chip filtrano il sommario: accendili e spegnili con un clic, oppure con Tab e Spazio. Con il mouse, le
        card si inclinano verso il puntatore.
      </p>

      <div className="filters" role="group" aria-labelledby="filters-label">
        <span className="filters__label" id="filters-label">
          Mostra
        </span>
        <Chip selected={showReady} onClick={() => setShowReady(!showReady)}>
          Pronti
        </Chip>
        <Chip selected={showPlanned} onClick={() => setShowPlanned(!showPlanned)}>
          In arrivo
        </Chip>
      </div>

      <p className="specimen__status" role="status">
        {visible.length === 0
          ? "Nessun componente da mostrare: accendi almeno un filtro."
          : `Mostrati ${visible.length} componenti su ${CATALOG.length}.`}
      </p>

      {visible.length > 0 && (
        <ul className="catalog">
          {visible.map((entry) => (
            <li key={entry.number}>
              <Card kicker={`Componente ${entry.number}`} heading={entry.name} tilt>
                <p>{entry.description}</p>
                <p className="catalog__state">{entry.ready ? "Pronto" : "In arrivo"}</p>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
