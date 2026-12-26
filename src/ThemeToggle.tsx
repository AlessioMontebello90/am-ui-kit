import { useState } from "react";
import { flushSync } from "react-dom";
import { Button } from "./components/Button/Button";
import { applyTheme, currentTheme, type Theme } from "./theme";

/** Il pulsante del tema: il nuovo tema si apre a cerchio, partendo dal pulsante. */
export function ThemeToggle() {
  // React chiama currentTheme una volta sola, al primo disegno.
  const [theme, setTheme] = useState<Theme>(currentTheme);
  const isDark = theme === "dark";

  function switchTheme(button: HTMLButtonElement) {
    const next: Theme = isDark ? "light" : "dark";

    function update() {
      applyTheme(next);
      // Di solito React aggiorna la pagina un attimo dopo; qui serve subito, prima che il browser fotografi il nuovo tema.
      flushSync(() => setTheme(next));
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || typeof document.startViewTransition !== "function") {
      update();
      return;
    }

    const { left, top, width, height } = button.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    // Il cerchio deve arrivare fino all'angolo della finestra più lontano dal pulsante.
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(update);

    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {
        // Se il browser salta l'animazione (per esempio con due clic molto veloci), il tema cambia lo stesso.
      });
  }

  return (
    <Button
      variant="quiet"
      className="theme-toggle"
      aria-pressed={isDark}
      onClick={(event) => switchTheme(event.currentTarget)}
    >
      Tema scuro
    </Button>
  );
}
