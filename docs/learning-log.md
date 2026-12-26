# Diario di apprendimento

Questo file raccoglie i concetti affrontati costruendo AM UI. A ogni milestone si aggiungono spiegazioni brevi e un esercizio pratico; non è una trascrizione della chat. I concetti già visti in Contrasto AA si richiamano senza rispiegarli da capo.

## Percorso

Le tappe dalla creazione alla pubblicazione. Una tappa si spunta quando è verificata. Si sviluppa in locale con un commit a fine tappa; repo su GitHub, push e pubblicazione si fanno una sola volta, alla tappa 11.

- [x] 1. Il progetto nasce con Vite, React e TypeScript
- [x] 2. Fondamenta editoriali: token, font ospitati in locale, tema chiaro e scuro con il cambio a cerchio
- [x] 3. Button: varianti con union type e `children`
- [ ] 4. Chip e Card: stato selezionato, composizione, card che si inclina
- [ ] 5. La vetrina: impaginazione, anteprime dal vivo, codice da copiare, linee che si disegnano scorrendo
- [ ] 6. La rivista 3D in CSS: `perspective`, facce, luce simulata, trascinamento
- [ ] 7. Tabs: frecce da tastiera e gestione del focus
- [ ] 8. Dialog: `<dialog>` nativo, entrata animata, focus che entra ed esce
- [ ] 9. La rivista in WebGL con three.js e React Three Fiber, caricata solo quando serve
- [ ] 10. Rifinitura: accessibilità, metadati, README con screenshot
- [ ] 11. Pubblicazione: repo pubblica su GitHub e demo su Vercel
- [ ] 12. Nel portfolio: la scheda del progetto

## Milestone 1 — Il progetto nasce con Vite

- **Stessa partenza di Contrasto AA:** il progetto è nato dal template ufficiale `react-ts` di create-vite 9.4.2 (React 19.3, TypeScript 7.1, Vite 8.4), poi è stato ripulito allo stesso modo: via la pagina demo, le immagini di esempio e il linter Oxlint; `"strict": true` scritto in modo esplicito nei due `tsconfig`, un `if` su `#root` al posto di `!` e lo script `typecheck`. Il percorso di avvio, gli script e i tre `tsconfig` funzionano come nella Milestone 1 di Contrasto AA.
- **Una cartella che esisteva già:** create-vite vuole una cartella vuota, mentre `am-ui-kit` conteneva già i file di graphify. Il progetto è stato generato in una cartella temporanea e poi copiato qui, così `.graphify/` è rimasta intatta; `.gitignore` la tiene fuori da git.
- **Libreria e vetrina:** in un design system ci sono due cose diverse. La libreria sono i componenti (Button, Chip, …), che andranno in `src/components/`, uno per cartella. La vetrina è il sito che li mostra: li importa come farebbe qualsiasi altro progetto. La regola è a senso unico: la vetrina usa i componenti, un componente non sa nulla della vetrina. Le cartelle arrivano con il primo componente, alla tappa 3.
- **Il browser ha già un tema scuro:** `color-scheme: light dark`, in `src/index.css` e come `<meta>` in `index.html`, dice al browser che la pagina sa stare su sfondo chiaro e su sfondo scuro. Senza scrivere un solo colore, sfondo e testo seguono l'aspetto del sistema: sono i colori di sistema `Canvas` e `CanvasText`. Verificato con il sistema in modalità scura: sfondo scuro e testo bianco. I due `<meta name="theme-color">` con `media` colorano invece la barra del browser sui telefoni, bianca o nera. Nella tappa 2 i token di AM UI prenderanno il posto dei colori di sistema.
- **Pronto per Vercel fin da ora:** `package-lock.json` contiene anche i programmi per Linux che Vite usa per la build (`@rolldown/binding-linux-x64-gnu`), quelli che serviranno ai computer di Vercel.
- **Il peso di partenza:** la build contiene 68,6 kB compressi di JavaScript, cioè React e React DOM. È il numero da ricordare per capire quanto aggiungeranno i font (tappa 2) e three.js (tappa 9).

### Da consolidare

Con `npm run dev` attivo apri la pagina: il tuo Mac è in modalità scura, quindi la vedrai scura. In Impostazioni di Sistema → Aspetto scegli «Chiaro»: la pagina cambia da sola, senza ricaricare. Poi in `src/index.css` scrivi `color-scheme: light;` e torna all'aspetto scuro: la pagina resta chiara, perché ora dichiara di saper stare solo su sfondo chiaro. Rimetti `light dark`.

## Milestone 2 — Fondamenta editoriali: token, font e temi

- **I token, il vocabolario dello stile:** `src/components/tokens.css` raccoglie in custom properties colori, caratteri, dimensioni del testo, spazi, linee, focus e movimento. Sta in `src/components/` perché è la base della libreria: la cartella nasce ora, prima del primo componente. La vetrina (`src/index.css`) non scrive più valori a mano, usa solo token. Alcuni token, come i chip arrotondati o il carattere del codice, serviranno nelle prossime tappe.
- **`light-dark()`, un colore con due valori:** `--color-paper: light-dark(#ffffff, #111111)` vale il primo colore con il tema chiaro e il secondo con lo scuro. A scegliere è `color-scheme`, la proprietà della tappa 1: ora, oltre ai colori di sistema, sceglie anche i nostri. Ogni colore si scrive una volta sola, con le due versioni affiancate. I contrasti scritti nei commenti sono ricalcolati con le funzioni di Contrasto AA.
- **`data-theme` sceglie il tema:** in `tokens.css`, `[data-theme="dark"]` imposta `color-scheme: dark`. Su `<html>` vale per tutta la pagina; su un riquadro vale solo lì dentro. Verificato con un riquadro scuro dentro la pagina chiara: servirà nella vetrina per mostrare un componente nei due temi affiancati.
- **Quando la build traduce il CSS:** per i browser più vecchi (Safari 16, Chrome 107) Vite 8 riscriveva `light-dark()` con un trucco che sceglie i colori una volta sola, su `<html>`. Il tema della pagina funzionava, quello di un riquadro no, e solo nella build: con `npm run dev` il CSS non viene tradotto. In `vite.config.ts`, `build.cssTarget` elenca i browser che leggono `light-dark()` da soli, quelli usciti da maggio 2024: ora il CSS pubblicato è quello scritto. In un browser più vecchio i token non valgono e restano i colori di sistema, chiari o scuri, quindi la pagina resta leggibile; provato simulando un browser che non conosce `light-dark()`.
- **Font con gli assi che servono:** Fraunces e Instrument Sans arrivano con Fontsource, come in Contrasto AA. Di Fraunces usiamo `opsz.css` e `opsz-italic.css`: l'asse `opsz`, la dimensione ottica, adatta il disegno alla grandezza del testo, più contrastato nei titoli e più robusto nei testi. L'anteprima scelta usava anche l'asse `SOFT`, che arrotonda le forme: costava 122 kB in più per una differenza appena visibile, così è rimasto fuori. La pagina scarica tre file: 67 kB per Fraunces, 82 kB per il suo corsivo, 30 kB per Instrument Sans.
- **Il tema ricordato, senza lampi:** il pulsante salva la scelta in `localStorage`, la memoria del browser per questo sito (`src/theme.ts`). React però parte solo dopo aver scaricato il JavaScript: per non mostrare per un attimo il tema sbagliato, un piccolo script nell'`<head>` di `index.html` legge la scelta e imposta `data-theme` prima che la pagina venga disegnata. Verificato bloccando il JavaScript dell'app: la pagina era già scura. Senza una scelta salvata vale il tema del sistema, letto all'apertura: se cambi l'aspetto del Mac a pagina aperta, il cambio arriva alla prossima apertura. L'esercizio della Milestone 1 ora va fatto ricaricando la pagina.
- **Il pulsante del tema (`src/ThemeToggle.tsx`):** un `<button>` con `aria-pressed`, che dice agli screen reader se il tema scuro è attivo. L'etichetta resta «Tema scuro» e cambia solo lo stato; l'icona è un cerchio disegnato dal CSS, pieno a metà o tutto pieno. In `useState(currentTheme)` la funzione è passata senza parentesi: così React la chiama solo al primo disegno.
- **Il cambio a cerchio con le View Transitions:** `document.startViewTransition(update)` fotografa la pagina, esegue `update` e fotografa la pagina nuova. Poi `animate()` mostra la foto nuova dentro un cerchio che parte dal pulsante e si allarga fino all'angolo più lontano della finestra. Dentro `update`, `flushSync` obbliga React ad aggiornare subito il pulsante, prima della seconda foto: di solito React lo farebbe un attimo dopo. Con «Riduci movimento», o in un browser senza View Transitions, il tema cambia di colpo.
- **Il peso dopo la tappa:** JavaScript 69,1 kB compressi (mezzo kB in più per il pulsante), CSS 1,8 kB, font 179 kB.

### Da consolidare

Con `npm run dev` attivo premi «Tema scuro» con il mouse, poi con Tab e Invio: il cerchio parte sempre dal pulsante. In DevTools, nel pannello Application → Local Storage, trovi `am-ui-theme`: cancellalo e ricarica, e la pagina torna al tema del Mac. Infine in `src/components/tokens.css` cambia il secondo colore di `--color-accent` in `#ff7a6e`: nel tema scuro l'etichetta e la parola «rivista» diventano color corallo, nel chiaro non cambia nulla. Rimetti `#4fd49a`.

## Milestone 3 — Button: varianti con union type e `children`

- **Il primo componente:** `src/components/Button/` contiene `Button.tsx` e `Button.css`, e il `.tsx` importa il suo CSS: chi usa il Button riceve anche i suoi stili, senza doverci pensare. Le classi hanno il prefisso `am-` (`am-button`, `am-button--primary`): il CSS di una libreria vale per tutta la pagina, e il prefisso evita scontri con le classi di chi la usa.
- **Union type per le varianti:** `type ButtonVariant = "primary" | "secondary" | "quiet"` dice che `variant` può valere solo una di queste tre parole. `variant="primay"` è un errore di tipo, segnalato da VS Code e da `npm run typecheck` con il suggerimento «Did you mean "primary"?». La variante diventa la classe `am-button--${variant}`: tre valori possibili, tre regole CSS. Lo stesso tipo controlla anche l'elenco degli esempi in `src/ButtonDemo.tsx`. Anche React usa gli union type: la prop `type` di un pulsante accetta solo `"button" | "submit" | "reset"`.
- **`children`, il contenuto tra i tag:** in `<Button>Salva</Button>` la parola «Salva» arriva al componente come prop `children`, di tipo `ReactNode` (testo, altri elementi o tutti e due). Nel nostro tipo è obbligatoria: `<Button />` senza testo è un errore, perché un pulsante senza nome non si capisce, né a vista né con uno screen reader.
- **Tutto quello che accetta un `<button>`:** `ComponentProps<"button">` è il tipo di tutte le props di un `<button>` di React (`onClick`, `disabled`, `aria-pressed`, …) e `&` gli aggiunge le nostre due. Nei parametri, `...rest` raccoglie le props che non abbiamo nominato e `{...rest}` le passa al `<button>` vero: così `onClick` e `disabled` funzionano senza riscriverli uno per uno. Il pulsante del tema ora è un `<Button variant="quiet">` con `aria-pressed`, `onClick` e una classe in più per la sua icona; le classi si sommano, non si sostituiscono.
- **Valori predefiniti:** nei parametri, `variant = "secondary"` e `type = "button"` valgono quando chi usa il Button non li scrive. `"secondary"` perché l'azione principale va scelta apposta. `type="button"` perché un `<button>` dentro un modulo, se non dici altro, lo invia (`type="submit"`): un errore classico. Per inviare un modulo si scrive `type="submit"`.
- **Ogni stato, solo con i token:** normale, passaggio del mouse, focus da tastiera, pressione (il pulsante scende di 1px) e disattivato. Due token nuovi: `--color-accent-hover` (7,64:1 e 11,83:1) e `--control-height`, l'altezza minima di 44px. I disattivati restano leggibili (4,5:1, anche se le WCAG non lo chiedono) e Tab li salta. Gli stili al passaggio del mouse stanno dentro `@media (hover: hover)`: su un telefono, dopo un tocco, il pulsante resterebbe "acceso". Il bordo trasparente diventa visibile con i colori a contrasto elevato di Windows, che tolgono gli sfondi. Il contorno del focus è scritto anche in `Button.css`: il componente non si affida alla regola della vetrina.
- **La prova nella pagina:** `src/ButtonDemo.tsx` mostra le tre varianti, attive e disattivate, e una riga `role="status"` che dice quale pulsante hai premuto. È provvisoria: la vetrina vera arriva nella tappa 5.
- **Il peso:** JavaScript 69,7 kB compressi (0,6 in più), CSS 2,3 kB.

### Da consolidare

In `src/ButtonDemo.tsx` cambia `variant: "quiet"` in `variant: "link"`: VS Code sottolinea l'errore e `npm run typecheck` fallisce. Con `npm run dev` invece la pagina si aggiorna lo stesso, perché Vite traduce il codice senza controllare i tipi: il pulsante resta senza sottolineatura, perché nessuna regola CSS si chiama `am-button--link`. Rimetti `"quiet"`. Poi in `src/App.tsx` importa il Button (`import { Button } from "./components/Button/Button";`) e scrivi `<Button />` sotto `<ButtonDemo />`: l'errore dice che manca `children`. Correggilo in `<Button variant="primary" onClick={() => alert("Ciao")}>Prova</Button>` e premilo: l'`onClick` arriva al `<button>` vero grazie a `...rest`. Alla fine togli la riga e l'import.
