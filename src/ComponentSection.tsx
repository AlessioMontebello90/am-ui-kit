import type { ReactNode } from "react";
import type { CatalogEntry } from "./catalog";
import { CodeBlock } from "./CodeBlock";
import { SectionHead } from "./SectionHead";

type ComponentSectionProps = {
  entry: CatalogEntry;
  /** Il file dell'esempio: lo stesso che gira nell'anteprima, importato anche come testo con ?raw. */
  file: string;
  code: string;
  preview: ReactNode;
  notes: ReactNode[];
};

/** La scheda di un componente: anteprima dal vivo, codice da copiare e note di accessibilità. */
export function ComponentSection({ entry, file, code, preview, notes }: ComponentSectionProps) {
  const titleId = `${entry.id}-title`;

  return (
    <section className="section" id={entry.id} aria-labelledby={titleId}>
      <SectionHead
        titleId={titleId}
        kicker={`Componente ${entry.number}`}
        title={entry.name}
        lead={entry.description}
      />

      <div className="showcase">
        <div className="showcase__demo">
          <p className="showcase__label">Anteprima</p>
          <div className="showcase__stage">{preview}</div>
          <CodeBlock file={file} code={code} />
        </div>

        <div className="showcase__notes">
          <h3>Accessibilità</h3>
          <ul>
            {notes.map((note, index) => (
              // Le note sono fisse e non cambiano ordine: la posizione basta come chiave.
              <li key={index}>{note}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
