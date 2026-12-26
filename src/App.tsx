import { CATALOG } from "./catalog";
import { CatalogSection } from "./CatalogSection";
import { Magazine } from "./magazine/Magazine";
import { Showcase } from "./Showcase";
import { ThemeToggle } from "./ThemeToggle";

// I componenti pronti, elencati come si scrive in italiano: «Button, Chip, Card e Tabs».
// Quando un componente diventa pronto in catalog.ts, entra da solo nell'elenco.
const READY_NAMES = new Intl.ListFormat("it").format(
  CATALOG.filter((entry) => entry.ready).map((entry) => entry.name),
);

export function App() {
  return (
    <div className="page">
      <header className="masthead">
        <p className="masthead__title">AM UI</p>
        <ThemeToggle />
      </header>

      <main>
        <div className="hero">
          <div className="hero__text">
            <p className="kicker">Design system · React</p>
            <h1>
              Componenti React, impaginati come una <em>rivista</em>.
            </h1>
            <p className="deck">
              {READY_NAMES}: da provare dal vivo, con il codice da copiare e le note di accessibilità.
            </p>
            <p className="status">In costruzione</p>
          </div>
          <Magazine />
        </div>

        <CatalogSection />
        <Showcase />
      </main>

      <footer className="colophon">
        <p className="colophon__title">AM UI · N° 01</p>
        <p>
          A cura di Alessio Montebello. Composto in Fraunces e Instrument Sans, costruito con React, TypeScript e
          Vite.
        </p>
        <p>
          <a href="#sommario">
            Torna al sommario<span aria-hidden="true"> ↑</span>
          </a>
        </p>
      </footer>
    </div>
  );
}
