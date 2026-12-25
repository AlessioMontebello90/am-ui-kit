import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
// Fraunces con l'asse opsz: il disegno si adatta alla dimensione del testo. Il corsivo serve alle parole in evidenza.
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/fraunces/opsz-italic.css";
import "@fontsource-variable/instrument-sans";
import "./components/tokens.css";
import "./index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Elemento #root non trovato nell'HTML.");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
