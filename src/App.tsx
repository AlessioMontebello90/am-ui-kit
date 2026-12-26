import { ButtonDemo } from "./ButtonDemo";
import { ChipCardDemo } from "./ChipCardDemo";
import { ThemeToggle } from "./ThemeToggle";

export function App() {
  return (
    <div className="page">
      <header className="masthead">
        <p className="masthead__title">AM UI</p>
        <ThemeToggle />
      </header>

      <main>
        <div className="hero">
          <p className="kicker">Design system · React</p>
          <h1>
            Componenti React, impaginati come una <em>rivista</em>.
          </h1>
          <p className="deck">
            Button, Chip, Card, Tabs e Dialog: da provare dal vivo, con il codice da copiare e le note di
            accessibilità.
          </p>
          <p className="status">In costruzione</p>
        </div>

        <ButtonDemo />
        <ChipCardDemo />
      </main>
    </div>
  );
}
