import { flip, rotate, shade, type Vector } from "./light";

/** Come è girata la rivista, in gradi: rx in su e in giù, ry a destra e a sinistra. */
type Angles = { rx: number; ry: number };

const REST: Angles = { rx: -8, ry: 28 };
const OPEN_VIEW: Angles = { rx: -14, ry: 4 };
const OPEN_ANGLE = -158; // la copertina aperta, quasi piatta
const INTRO_SECONDS = 2.4; // sotto i 5 secondi: un movimento automatico più lungo andrebbe fermato con un pulsante
const INTRO_SWING = 40; // gradi

export type MagazineMotion = {
  rotateBy(degrees: number): void;
  setOpen(open: boolean): void;
  destroy(): void;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function find(stage: HTMLElement, selector: string): HTMLElement {
  const element = stage.querySelector<HTMLElement>(selector);

  if (!element) {
    throw new Error(`Nella rivista 3D manca ${selector}.`);
  }

  return element;
}

function parseNormal(value: string | undefined): Vector {
  const [x = 0, y = 0, z = 1] = (value ?? "").split(",").map(Number);
  return [x, y, z];
}

/**
 * Fa muovere la rivista: trascinamento con inerzia, rotazioni e apertura animate, un'oscillazione iniziale.
 * Lavora direttamente sul DOM: scrive le custom properties che il CSS usa nei transform, come l'inclinazione
 * della Card, e chiede un nuovo frame solo finché qualcosa si muove.
 */
export function createMagazineMotion(stage: HTMLElement): MagazineMotion {
  const scene = find(stage, ".magazine__scene");
  const coverFront = find(stage, "[data-cover='front']");
  const coverInside = find(stage, "[data-cover='inside']");
  const faces = [...stage.querySelectorAll<HTMLElement>("[data-normal]")].map((element) => ({
    element,
    normal: parseNormal(element.dataset.normal),
  }));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let rx = REST.rx;
  let ry = REST.ry;
  let velocity = 0; // gradi al secondo, lasciati dal trascinamento
  let target: Angles | null = null; // dove arrivare dopo un pulsante
  let open = 0; // da 0, chiusa, a 1, aperta
  let openTarget = 0;
  let introStart: number | null = null;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let lastTime = 0;
  let frame: number | null = null;
  let previous = 0;

  // Si avvicina alla meta di una frazione che dipende dal tempo passato: stessa velocità a 60 e a 120 frame al secondo.
  function approach(value: number, goal: number, seconds: number, speed: number) {
    return reduceMotion.matches ? goal : goal + (value - goal) * Math.exp(-speed * seconds);
  }

  function draw() {
    const cover = OPEN_ANGLE * open;
    scene.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    scene.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    scene.style.setProperty("--open", `${cover.toFixed(2)}deg`);
    scene.style.setProperty("--shift", open.toFixed(3));

    for (const face of faces) {
      face.element.style.setProperty("--shade", shade(rotate(face.normal, rx, ry)).toFixed(3));
    }

    // La copertina gira anche attorno al dorso: prima la sua rotazione, poi quella di tutta la rivista.
    const coverNormal = rotate(rotate([0, 0, 1], 0, cover), rx, ry);
    coverFront.style.setProperty("--shade", shade(coverNormal).toFixed(3));
    coverInside.style.setProperty("--shade", shade(flip(coverNormal)).toFixed(3));
  }

  function step(now: number) {
    frame = null;
    const seconds = clamp((now - previous) / 1000, 0, 0.05);
    let moving = false;

    if (!dragging) {
      if (target) {
        rx = approach(rx, target.rx, seconds, 7.5);
        ry = approach(ry, target.ry, seconds, 7.5);

        if (Math.abs(target.rx - rx) < 0.05 && Math.abs(target.ry - ry) < 0.05) {
          rx = target.rx;
          ry = target.ry;
          target = null;
        } else {
          moving = true;
        }
      } else if (introStart !== null) {
        const elapsed = (now - introStart) / 1000;

        if (elapsed >= INTRO_SECONDS) {
          ry = REST.ry;
          introStart = null;
        } else {
          // Un'andata e ritorno che parte e arriva piano: (1 - cos) / 2 va da 0 a 1 e torna a 0.
          ry = REST.ry - (INTRO_SWING * (1 - Math.cos((2 * Math.PI * elapsed) / INTRO_SECONDS))) / 2;
          moving = true;
        }
      } else if (!reduceMotion.matches && Math.abs(velocity) > 5) {
        ry += velocity * seconds;
        velocity *= Math.exp(-3.7 * seconds);
        moving = true;
      } else {
        velocity = 0;
      }
    }

    open = approach(open, openTarget, seconds, 4.5);

    if (Math.abs(openTarget - open) < 0.001) {
      open = openTarget;
    } else {
      moving = true;
    }

    draw();

    if (moving) {
      request();
    }
  }

  function request() {
    if (frame === null) {
      previous = performance.now();
      frame = requestAnimationFrame(step);
    }
  }

  function onPointerDown(event: PointerEvent) {
    // Solo il tasto principale del mouse; con il dito e con la penna il tasto vale sempre 0.
    if (event.button !== 0) return;

    dragging = true;
    target = null;
    introStart = null;
    velocity = 0;
    lastX = event.clientX;
    lastY = event.clientY;
    lastTime = event.timeStamp;
    // Da qui i movimenti arrivano al palco anche se il puntatore esce dai suoi bordi.
    stage.setPointerCapture(event.pointerId);
    stage.classList.add("is-dragging");
  }

  function onPointerMove(event: PointerEvent) {
    if (!dragging) return;

    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    const seconds = Math.max((event.timeStamp - lastTime) / 1000, 0.001);
    lastX = event.clientX;
    lastY = event.clientY;
    lastTime = event.timeStamp;

    ry += dx * 0.5;

    // Con il dito si gira solo a destra e a sinistra: in verticale il dito fa scorrere la pagina.
    if (event.pointerType === "mouse") {
      rx = clamp(rx - dy * 0.3, -30, 20);
    }

    velocity = clamp(velocity * 0.5 + ((dx * 0.5) / seconds) * 0.5, -900, 900);
    request();
  }

  function onPointerEnd(event: PointerEvent) {
    if (!dragging) return;

    dragging = false;
    stage.classList.remove("is-dragging");

    // Se il puntatore era fermo da un po' quando l'hai lasciato, la rivista non deve continuare a girare.
    if (event.timeStamp - lastTime > 80) {
      velocity = 0;
    }

    request();
  }

  // L'oscillazione iniziale parte la prima volta che almeno metà del palco è visibile, e mai con «Riduci movimento».
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;

      observer.disconnect();

      if (!reduceMotion.matches) {
        introStart = performance.now();
        request();
      }
    },
    { threshold: 0.5 },
  );

  stage.addEventListener("pointerdown", onPointerDown);
  stage.addEventListener("pointermove", onPointerMove);
  stage.addEventListener("pointerup", onPointerEnd);
  stage.addEventListener("pointercancel", onPointerEnd);
  observer.observe(stage);
  draw();

  return {
    rotateBy(degrees) {
      const from = target ?? { rx, ry };
      target = { rx: from.rx, ry: from.ry + degrees };
      introStart = null;
      velocity = 0;
      request();
    },

    setOpen(isOpen) {
      openTarget = isOpen ? 1 : 0;
      const view = isOpen ? OPEN_VIEW : REST;
      // Torna a guardarla dal davanti, al giro più vicino: dopo tanti giri ry può valere anche 1000 gradi.
      const turns = Math.round((ry - view.ry) / 360) * 360;
      target = { rx: view.rx, ry: turns + view.ry };
      introStart = null;
      velocity = 0;
      request();
    },

    destroy() {
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }

      observer.disconnect();
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", onPointerEnd);
      stage.removeEventListener("pointercancel", onPointerEnd);
    },
  };
}
