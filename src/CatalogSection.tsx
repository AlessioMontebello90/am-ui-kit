import { useState } from "react";
import { CATALOG } from "./catalog";
import { Card } from "./components/Card/Card";
import { Chip } from "./components/Chip/Chip";
import { SectionHead } from "./SectionHead";

/** Il sommario: i chip filtrano i componenti, le card dei componenti pronti portano alla loro scheda. */
export function CatalogSection() {
  const [showReady, setShowReady] = useState(true);
  const [showPlanned, setShowPlanned] = useState(true);
  const visible = CATALOG.filter((entry) => (entry.ready ? showReady : showPlanned));

  return (
    <section className="section" id="sommario" aria-labelledby="sommario-title">
      <SectionHead
        titleId="sommario-title"
        kicker="In questo numero"
        title="Sommario"
        lead="I componenti di AM UI. Filtrali con i chip e apri la scheda di quelli pronti."
      />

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

      <p className="filters__count" role="status">
        {visible.length === 0
          ? "Nessun componente da mostrare: accendi almeno un filtro."
          : `Mostrati ${visible.length} componenti su ${CATALOG.length}.`}
      </p>

      {visible.length > 0 && (
        <ul className="catalog">
          {visible.map((entry) => (
            <li key={entry.id}>
              <Card kicker={`Componente ${entry.number}`} heading={entry.name} tilt={entry.ready}>
                <p>{entry.description}</p>
                {entry.ready ? (
                  <p className="catalog__foot">
                    <a className="catalog__link" href={`#${entry.id}`}>
                      Scheda di {entry.name}
                      <span aria-hidden="true"> →</span>
                    </a>
                  </p>
                ) : (
                  <p className="catalog__foot">In arrivo</p>
                )}
              </Card>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
