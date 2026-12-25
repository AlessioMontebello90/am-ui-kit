/** I due temi di AM UI. */
export type Theme = "light" | "dark";

// La stessa chiave è nello script dentro index.html, che applica il tema prima del primo disegno.
const STORAGE_KEY = "am-ui-theme";

/** Il tema della pagina: quello impostato dallo script in index.html oppure, se manca, quello del sistema. */
export function currentTheme(): Theme {
  const theme = document.documentElement.dataset.theme;

  if (theme === "light" || theme === "dark") {
    return theme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Cambia il tema della pagina e lo ricorda per la prossima visita. */
export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;

  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Se la memoria del browser non è disponibile, il tema vale solo per questa visita.
  }
}
