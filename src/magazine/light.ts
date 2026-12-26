// La luce simulata della rivista 3D: funzioni pure, senza DOM, come i calcoli di Contrasto AA.

/** Una direzione nello spazio, come nel CSS: x verso destra, y verso il basso, z verso chi guarda. */
export type Vector = [number, number, number];

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

function normalize([x, y, z]: Vector): Vector {
  const length = Math.hypot(x, y, z);
  return [x / length, y / length, z / length];
}

/** La direzione opposta: il retro di una faccia guarda dall'altra parte. */
export function flip([x, y, z]: Vector): Vector {
  return [-x, -y, -z];
}

/** Ruota una direzione come fa `rotateX(rx) rotateY(ry)` nel CSS: prima attorno all'asse verticale, poi a quello orizzontale. */
export function rotate([x, y, z]: Vector, rx: number, ry: number): Vector {
  const a = toRadians(ry);
  const b = toRadians(rx);
  const x1 = x * Math.cos(a) + z * Math.sin(a);
  const z1 = -x * Math.sin(a) + z * Math.cos(a);
  return [x1, y * Math.cos(b) - z1 * Math.sin(b), y * Math.sin(b) + z1 * Math.cos(b)];
}

// La luce arriva da destra, dall'alto (y negativa) e dal davanti.
const LIGHT = normalize([0.35, -0.45, 0.82]);

/**
 * Quanto scurire una faccia, da 0 a 0,2. `normal` è la direzione verso cui guarda la faccia.
 * Il prodotto scalare dice quanto guarda verso la luce: 1 se la guarda dritta, 0 o meno se le volta le spalle.
 * Il massimo è 0,2: con un velo più scuro il verde stampato scenderebbe sotto 4,5:1 (calcolato con Contrasto AA).
 */
export function shade(normal: Vector): number {
  const facing = normal[0] * LIGHT[0] + normal[1] * LIGHT[1] + normal[2] * LIGHT[2];
  return 0.2 * (1 - Math.max(0, facing));
}
