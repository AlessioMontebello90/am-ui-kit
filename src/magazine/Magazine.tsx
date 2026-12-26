import { useEffect, useRef, useState } from "react";
import { CATALOG } from "../catalog";
import { Button } from "../components/Button/Button";
import { createMagazineMotion, type MagazineMotion } from "./motion";
import "./Magazine.css";

// Per gli screen reader la rivista è un'immagine: questa è la sua descrizione, che cambia quando si apre.
const DESCRIPTION = {
  closed: "La rivista AM UI, numero 01, in 3D. In copertina: «Componenti React, impaginati come una rivista».",
  open: "La rivista AM UI aperta: a sinistra l'editoriale, a destra il sommario con i cinque componenti.",
};

/** La rivista AM UI in 3D, fatta solo con HTML e CSS: si trascina, si ruota con i pulsanti e si apre. */
export function Magazine() {
  const stageRef = useRef<HTMLDivElement>(null);
  const motionRef = useRef<MagazineMotion | null>(null);
  const [open, setOpen] = useState(false);

  // Dopo il primo disegno collega il movimento alla rivista. La funzione restituita lo scollega:
  // React la chiama quando la rivista sparisce dalla pagina.
  useEffect(() => {
    if (!stageRef.current) return;

    const motion = createMagazineMotion(stageRef.current);
    motionRef.current = motion;

    return () => {
      motion.destroy();
      motionRef.current = null;
    };
  }, []);

  function toggleOpen() {
    motionRef.current?.setOpen(!open);
    setOpen(!open);
  }

  return (
    <div className="magazine">
      <div className="magazine__stage" ref={stageRef}>
        <div className="magazine__scene" role="img" aria-label={open ? DESCRIPTION.open : DESCRIPTION.closed}>
          {/* aria-hidden: per gli screen reader basta la descrizione dell'immagine, il testo stampato non si legge due volte.
              data-theme="light": la carta resta bianca anche con il tema scuro, come una rivista vera. */}
          <div className="magazine__book" data-theme="light" aria-hidden="true">
            <div className="magazine__face magazine__face--back" data-normal="0,0,-1">
              <div className="sheet">
                <p className="sheet__headline">
                  <em>Componenti chiari, accessibili e pronti da copiare.</em>
                </p>
                <div className="sheet__barcode" />
                <p className="sheet__credit">AM UI · N° 01</p>
              </div>
            </div>
            <div className="magazine__face magazine__face--spine" data-normal="-1,0,0">
              <span className="magazine__spine-text">AM UI · N° 01</span>
            </div>
            <div className="magazine__face magazine__face--fore" data-normal="1,0,0" />
            <div className="magazine__face magazine__face--top" data-normal="0,-1,0" />
            <div className="magazine__face magazine__face--bottom" data-normal="0,1,0" />
            <div className="magazine__face magazine__face--page" data-normal="0,0,1">
              <div className="sheet">
                <p className="sheet__label sheet__label--accent">In questo numero</p>
                <p className="sheet__big">Sommario</p>
                <ol className="sheet__toc">
                  {CATALOG.map((entry) => (
                    <li key={entry.id}>
                      <span>{entry.number}</span>
                      {entry.name}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="magazine__cover">
              <div className="magazine__cover-front" data-cover="front">
                <div className="sheet">
                  <div className="sheet__mast">
                    <span className="sheet__title">AM UI</span>
                    <span className="sheet__label">N° 01</span>
                  </div>
                  <p className="sheet__label sheet__label--accent">Design system · React</p>
                  <p className="sheet__headline">
                    Componenti React, impaginati come una <em>rivista</em>.
                  </p>
                  <p className="sheet__lines">{CATALOG.map((entry) => entry.name).join(" · ")}</p>
                  <p className="sheet__credit">A cura di Alessio Montebello</p>
                </div>
              </div>
              <div className="magazine__cover-inside" data-cover="inside">
                <div className="sheet">
                  <p className="sheet__label sheet__label--accent">Editoriale</p>
                  <p className="sheet__headline">Ogni componente ha la sua pagina.</p>
                  <p className="sheet__body">
                    Un'anteprima da usare con il mouse e con la tastiera, il codice pronto da copiare e le note di
                    accessibilità.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="magazine__ground" aria-hidden="true" />
        </div>
      </div>

      <div className="magazine__controls">
        <Button variant="quiet" aria-label="Ruota a sinistra" onClick={() => motionRef.current?.rotateBy(-45)}>
          <span aria-hidden="true">←</span> Ruota
        </Button>
        <Button variant="secondary" onClick={toggleOpen}>
          {open ? "Chiudi il numero" : "Apri il numero"}
        </Button>
        <Button variant="quiet" aria-label="Ruota a destra" onClick={() => motionRef.current?.rotateBy(45)}>
          Ruota <span aria-hidden="true">→</span>
        </Button>
      </div>
      <p className="magazine__help">Oppure trascinala, con il mouse o con il dito.</p>
    </div>
  );
}
