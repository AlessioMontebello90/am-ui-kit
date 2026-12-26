import type { ComponentProps, PointerEvent, ReactNode } from "react";
import "./Card.css";

type CardProps = ComponentProps<"article"> & {
  /** L'etichetta piccola sopra il titolo. */
  kicker?: string;
  /** Il titolo della card. */
  heading: string;
  /** Il livello del titolo: dipende da dove sta la card nella pagina (sotto un h2 ci va un h3). */
  headingLevel?: 2 | 3 | 4;
  /** Se la card si inclina seguendo il mouse. */
  tilt?: boolean;
  /** Il contenuto: testo, link, altri componenti. */
  children: ReactNode;
};

const TILT_PROPERTIES = ["--am-card-tilt-x", "--am-card-tilt-y", "--am-card-glare-x", "--am-card-glare-y"];

// Scrive l'inclinazione direttamente nello stile: cambia a ogni movimento del mouse, e passare dallo
// stato di React vorrebbe dire ridisegnare la card decine di volte al secondo.
function tiltTowards(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") {
    return;
  }

  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  // Dove si trova il puntatore: da -0,5 (sinistra, in alto) a 0,5 (destra, in basso).
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;

  card.style.setProperty("--am-card-tilt-x", `${(y * -12).toFixed(2)}deg`);
  card.style.setProperty("--am-card-tilt-y", `${(x * 14).toFixed(2)}deg`);
  card.style.setProperty("--am-card-glare-x", `${((x + 0.5) * 100).toFixed(1)}%`);
  card.style.setProperty("--am-card-glare-y", `${((y + 0.5) * 100).toFixed(1)}%`);
}

function resetTilt(card: HTMLElement) {
  for (const property of TILT_PROPERTIES) {
    card.style.removeProperty(property);
  }
}

export function Card({
  kicker,
  heading,
  headingLevel = 3,
  tilt = false,
  className,
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}: CardProps) {
  const classes = ["am-card", tilt && "am-card--tilt", className].filter(Boolean).join(" ");
  const Heading = headingLevel === 2 ? "h2" : headingLevel === 4 ? "h4" : "h3";

  return (
    <article
      {...rest}
      className={classes}
      onPointerMove={(event) => {
        // Prima quello che ha chiesto chi usa la card, poi l'inclinazione.
        if (onPointerMove) onPointerMove(event);
        if (tilt) tiltTowards(event);
      }}
      onPointerLeave={(event) => {
        if (onPointerLeave) onPointerLeave(event);
        if (tilt) resetTilt(event.currentTarget);
      }}
    >
      <div className="am-card__surface">
        {kicker && <p className="am-card__kicker">{kicker}</p>}
        <Heading className="am-card__heading">{heading}</Heading>
        <div className="am-card__body">{children}</div>
      </div>
    </article>
  );
}
