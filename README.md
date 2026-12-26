# AM UI

Un piccolo design system React in stile editoriale. I componenti si provano dal vivo in una vetrina impaginata come una rivista, con il codice da copiare e le note di accessibilità, in tema chiaro e scuro. In apertura c'è una rivista in 3D, disegnata con HTML e CSS senza librerie 3D: si trascina, si ruota e si apre.

**Demo:** [am-ui-kit.vercel.app](https://am-ui-kit.vercel.app)

![L'apertura di AM UI nel tema chiaro: la testata con il pulsante «Tema scuro», il titolo «Componenti React, impaginati come una rivista» con «rivista» in verde, l'elenco Button, Chip, Card e Tabs e, a destra, la rivista in 3D chiusa, con il dorso verde e sotto i pulsanti per ruotarla e aprirla.](docs/screenshot.webp)

## Cosa c'è

- **Button:** tre varianti, `primary`, `secondary` e `quiet`, dalla più evidente alla più discreta.
- **Chip:** si accende e si spegne come un interruttore, con la spunta.
- **Card:** un'etichetta, un titolo e quello che serve, tra linee sottili. Con il mouse si può inclinare.
- **Tabs:** pannelli da sfogliare anche con le frecce della tastiera.
- **La vetrina:** per ogni componente un'anteprima dal vivo, il codice da copiare, che è lo stesso file che gira nell'anteprima, e le note di accessibilità.
- **La rivista in 3D:** sei facce e una copertina incernierata, montate con `perspective` e `transform`, con una luce simulata. Si trascina con il mouse o con il dito, e si ruota e si apre con i pulsanti.
- **Tema chiaro e scuro:** parte dal tema del sistema e si cambia con un pulsante, che ricorda la scelta; il nuovo tema si apre a cerchio.

In arrivo: il **Dialog** e la rivista in WebGL con three.js.

## Accessibilità

- Obiettivo WCAG 2.2 AA. Tutto si usa da tastiera, con un contorno verde intorno al focus in entrambi i temi.
- I colori sono token con un valore per il tema chiaro e uno per lo scuro, e i contrasti sono calcolati: il verde d'accento arriva a 5,38:1 sul bianco e a 10,08:1 sul nero.
- Gli stati non sono affidati solo al colore, come la spunta del Chip e la linea sotto la linguetta scelta, e restano visibili con i colori a contrasto elevato.
- Le Tabs seguono il pattern delle WAI-ARIA Authoring Practices: si entra con un solo Tab e ci si muove con le frecce, Home e Fine.
- Quello che si fa trascinando si fa anche con un clic (criterio 2.5.7). L'unico movimento automatico della rivista è un'oscillazione di 2,4 secondi, una volta sola (criterio 2.2.2). Per gli screen reader la rivista è un'immagine, con una descrizione che cambia quando si apre.
- Con «Riduci movimento» niente movimento automatico: la rivista non oscilla, le linee non si disegnano e il tema cambia senza il cerchio.
- Il layout regge da 320px. Controllato con axe-core 4.14 nei due temi: nessun problema. Il testo stampato sulla rivista e le frecce decorative, che axe non sa misurare, sono controllati a parte.

## Schermate

**Nel tema scuro**, con la rivista aperta:

![Nel tema scuro la rivista è aperta: a sinistra l'editoriale «Ogni componente ha la sua pagina», a destra il sommario con i cinque componenti, da Button a Dialog. La carta della rivista resta bianca.](docs/screenshots/rivista-aperta-scuro.webp)

**La scheda di un componente**, qui le Tabs usate con la tastiera:

![La scheda delle Tabs: nell'anteprima è scelta la linguetta «Caratteri», con il contorno verde del focus e la linea spessa sotto. Più in basso il codice dell'esempio con il pulsante «Copia» e, a destra, le note di accessibilità.](docs/screenshots/scheda-tabs.webp)

**Da telefono**, a 390px di larghezza:

<img src="docs/screenshots/telefono.webp" width="320" alt="L'apertura su un telefono: titolo, elenco dei componenti pronti, l'etichetta «In costruzione» e, sotto, la rivista in 3D con i pulsanti «Ruota», «Apri il numero» e «Ruota».">

## Cosa ho imparato

- **Varianti con union type e `children`:** in [`Button.tsx`](src/components/Button/Button.tsx) il tipo `"primary" | "secondary" | "quiet"` accetta solo le varianti previste, e le props native del `<button>` passano avanti con `...rest`.
- **Componenti controllati:** lo stato lo decide chi li usa (`selected` nel [Chip](src/components/Chip/Chip.tsx), `selected` e `onSelect` nelle [Tabs](src/components/Tabs/Tabs.tsx)), e lo stile segue gli attributi ARIA: aspetto e annuncio non possono andare in disaccordo.
- **Temi con custom properties:** in [`tokens.css`](src/components/tokens.css) ogni colore ha i suoi due valori in `light-dark()`. Il cambio di tema usa le View Transitions, e uno script nell'`<head>` evita il lampo del tema sbagliato all'apertura.
- **Il codice mostrato è quello che gira:** gli esempi in [`src/examples/`](src/examples) si importano due volte, come componente e come testo, con `?raw` di Vite.
- **Animazioni native:** transizioni CSS, `@starting-style` e linee che si disegnano scorrendo con `animation-timeline: view()`, sempre con un'alternativa per «Riduci movimento».
- **3D in CSS:** in [`src/magazine/`](src/magazine) `perspective` e `preserve-3d` montano la rivista, una luce simulata calcola l'ombra di ogni faccia, e il motore del movimento, collegato con `useEffect`, chiede frame a `requestAnimationFrame` solo finché qualcosa si muove.
- **Gestione del focus:** nelle Tabs il roving tabindex, i ref per spostare il focus e `useId` per collegare linguette e pannelli.
- **Pubblicazione:** metadati Open Graph per l'anteprima dei link condivisi, schermate dalla build vera e deploy automatico su Vercel.

Il percorso completo, tappa per tappa, è nel [diario di apprendimento](docs/learning-log.md).

## Avvio in locale

Serve [Node.js](https://nodejs.org/) 20.19 o 22.12 e successive.

```bash
npm install
npm run dev
```

## Comandi

| Comando | A cosa serve |
| --- | --- |
| `npm run dev` | avvia il server di sviluppo, che aggiorna la pagina a ogni salvataggio |
| `npm run typecheck` | controlla i tipi TypeScript |
| `npm run build` | controlla i tipi e crea in `dist/` la versione da pubblicare |
| `npm run preview` | mostra in locale la versione creata da `build` |

## Tecnologie

React 19, TypeScript 7 in modalità strict, Vite 8. Font Fraunces e Instrument Sans, ospitati con Fontsource. Nessuna libreria per le animazioni o per il 3D. Demo pubblicata su Vercel: ogni push su `main` la aggiorna.
