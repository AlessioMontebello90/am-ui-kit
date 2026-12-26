# Istruzioni del progetto AM UI

## Obiettivo

AM UI è un piccolo design system React in stile editoriale: Button, Chip, Card, Tabs e Dialog, presentati da una vetrina dove si provano dal vivo, se ne copia il codice e se ne leggono le note di accessibilità, con tema chiaro e scuro e una rivista in 3D. È anche un progetto di apprendimento: Alessio Montebello lo costruisce un passo alla volta per imparare varianti con union type, `children`, gestione del focus, temi con custom properties, animazioni e 3D. Quando sarà online entrerà nella sezione Progetti del suo portfolio.

## Come insegnare mentre si sviluppa

- Comunica in italiano, con un tono semplice e rispettoso; non dare per scontati i concetti frontend.
- Procedi per passaggi piccoli. Prima di un cambiamento sostanziale, spiega in poche righe cosa si farà e perché.
- Introduci al massimo uno o due concetti nuovi alla volta e collegali ai file concreti del progetto.
- Quando usi React, spiega componenti, JSX, props, stato ed eventi nel punto in cui servono.
- Quando usi TypeScript, spiega i tipi introdotti e il problema che prevengono; preferisci tipi semplici e specifici.
- Quando aggiungi un'animazione, spiega cosa si muove, perché, e cosa succede con «Riduci movimento».
- I concetti già visti in Contrasto AA (percorso di avvio, script, `tsconfig`, controllo di `null`, font con Fontsource) si richiamano in breve, senza rispiegarli da capo.
- Dopo ogni milestone, riassumi cosa è cambiato, cosa si è imparato e come verificarlo. Proponi un esercizio breve quando è utile, senza bloccare il lavoro.
- Non sostituire codice funzionante con una soluzione più complessa solo per introdurre una nuova libreria o pattern.

## Stack e architettura

- React, TypeScript in modalità strict e Vite, come il portfolio e Contrasto AA. È una pagina unica (`index.html` → `src/main.tsx` → `src/App.tsx`) senza backend.
- Libreria e vetrina restano separate: AM UI sta in `src/components/`, con i token in `tokens.css` e i componenti uno per cartella con i loro stili; tutto il resto di `src/` è la vetrina, che li importa come farebbe un altro progetto. Un componente non dipende mai dalla vetrina.
- Ogni componente ha `src/components/Nome/Nome.tsx`, che importa il suo `Nome.css`. Le classi hanno il prefisso `am-` (`am-button`, `am-button--primary`), le varianti sono union type, e il componente accetta le props native dell'elemento che disegna (`ComponentProps<"button">`), passandole avanti con `...rest`. Il Button parte da `type="button"`: per inviare un modulo serve `type="submit"`.
- Lo stato lo decide chi usa il componente (componenti controllati, come `selected` nel Chip e `selected`/`onSelect` nelle Tabs), e lo stile segue gli attributi ARIA (`[aria-pressed="true"]`, `[aria-selected="true"]`), così aspetto e annuncio non possono andare in disaccordo. Gli effetti di movimento sono opzionali (`tilt` nella Card) e valgono solo con il mouse e senza «Riduci movimento».
- I componenti che gestiscono il focus seguono i pattern delle WAI-ARIA Authoring Practices. Nelle Tabs solo la linguetta scelta è nel giro del tasto Tab (roving tabindex); frecce, Home e Fine spostano il focus con i ref e scelgono subito il pannello; con Alt, Ctrl o Cmd i tasti restano al browser. Gli id dei collegamenti ARIA (`aria-controls`, `aria-labelledby`) vengono da `useId`, mai scritti a mano. Una prop nativa che il componente usa con un altro significato (`onSelect` del `<div>`) si toglie dal tipo con `Omit`.
- La vetrina: i dati dei componenti in `src/catalog.ts`; il sommario in `CatalogSection.tsx`; una scheda per componente pronto in `Showcase.tsx` (`ComponentSection`: anteprima, codice, note di accessibilità). L'apertura in `App.tsx` elenca da sola i componenti pronti (`ready` in `catalog.ts`, uniti con `Intl.ListFormat`): quando un componente è pronto basta segnarlo lì. Gli esempi stanno in `src/examples/` e si importano due volte, come componente e come testo con `?raw`, così il codice mostrato è quello che gira. Le righe degli esempi non superano 64 caratteri, quelli che stanno nella colonna del codice a 1024px.
- La rivista 3D dell'apertura sta in `src/magazine/`: `Magazine.tsx` (facce e comandi), `motion.ts` (il motore: codice DOM collegato con `useEffect`, che scrive custom properties e chiede frame solo finché qualcosa si muove) e `light.ts` (la luce simulata, funzioni pure; il velo massimo è 0,2 per tenere il testo stampato sopra 4,5:1). Ciò che si fa trascinando ha sempre un'alternativa con un clic (WCAG 2.5.7) e nessun movimento automatico dura più di 5 secondi (2.2.2).
- Stile editoriale «C · Indipendente», scelto il 25/12/2026: titoli in Fraunces, testi e componenti in Instrument Sans, ospitati in locale con Fontsource. Di Fraunces si usano `opsz.css` e `opsz-italic.css`; l'asse `SOFT` è escluso perché costava 122 kB per una differenza appena visibile. Quasi solo bianco e nero con un accento verde bosco: `#0b7a4b` nel tema chiaro (5,38:1 sul bianco) e `#4fd49a` nel tema scuro (10,08:1 sul nero `#111111`). Neutri: `#ffffff` e `#111111`, testo secondario `#5c5c5c` / `#a3a3a3`, linee sottili `#d4d4d4` / `#3a3a3a`. Tanto spazio bianco, linee sottili al posto delle ombre, angoli vivi (i chip sono arrotondati).
- I valori dello stile sono token in `src/components/tokens.css`: componenti e vetrina usano solo token, mai valori scritti a mano. Ogni colore ha i due valori in `light-dark()`, scelti da `color-scheme`; `data-theme="light"` o `"dark"` forza un tema su `<html>` o su una parte della pagina. `build.cssTarget` in `vite.config.ts` impedisce alla build di tradurre `light-dark()`: va mantenuto. Verifica il contrasto (WCAG AA) quando abbini testo e sfondo.
- Il tema scelto con il pulsante si salva in `localStorage` con la chiave `am-ui-theme`. Lo script nell'`<head>` di `index.html` lo applica prima del primo disegno: deve restare allineato con `src/theme.ts`.
- Movimento: animazioni native (transizioni CSS, `@starting-style`, animazioni legate allo scorrimento, View Transitions), senza librerie. La rivista 3D si fa prima in CSS (`transform`, `perspective`), poi in WebGL con three.js e React Three Fiber, scaricata solo quando entra nello schermo e solo dove WebGL funziona; la versione CSS resta come riserva.
- Accessibilità WCAG 2.2 AA: navigazione da tastiera con focus visibile e i pattern ARIA giusti (Tabs con le frecce, Dialog che trattiene e poi restituisce il focus), un solo `h1`, etichette per i controlli, esiti non affidati solo al colore, layout leggibile da 320px. Con `prefers-reduced-motion` niente movimento automatico: tutto resta usabile. Con i colori forzati (contrasto elevato) il browser toglie gli sfondi disegnati, sfumature comprese: linee, indicatori e icone che hanno un significato si disegnano con i bordi, come la linea delle sezioni e delle Tabs e l'icona del tema.
- Non aggiungere dipendenze senza una motivazione concreta e senza parlarne prima. I due font sono installati dalla tappa 2; `three` e `@react-three/fiber` sono previsti per la tappa 9, da approvare allora.
- Non inventare contenuti, risultati o immagini: chiedi ad Alessio ciò che manca. Niente dati o nomi di clienti e datori di lavoro.

## Verifica

- `npm run typecheck` controlla i tipi TypeScript.
- `npm run build` controlla i tipi e crea la build di produzione in `dist/`.
- Per l'anteprima locale usa `npm run dev`; controlla la pagina a 320px e su desktop, in tema chiaro e scuro, e con «Riduci movimento» attivo.
- A fine tappa e prima del push: `npm run typecheck` e `npm run build`.

## Pubblicazione

- Repo pubblica `AlessioMontebello90/am-ui-kit` sull'account GitHub personale. Demo su Vercel (piano Hobby, gratuito) all'indirizzo `am-ui-kit.vercel.app`: ogni push su `main` ripubblica il sito.
- Il 26/12/2026 Alessio ha scelto di pubblicare prima del Dialog (tappa 8) e della rivista in WebGL (tappa 9), che nel sommario restano «In arrivo», e di chiudere qui il progetto per passare al prossimo. Se si riprende, si continua con un commit a fine tappa; prima di ogni push `npm run typecheck` e `npm run build`, perché ogni push va online. La scheda nel portfolio sta in `~/react-corso/porfolio AM/src/data/projects.ts`.
- Il progetto Vercel `am-ui-kit` segue la repo `am-ui-kit` (ramo `main`). Si gestisce dal terminale: `vercel ls am-ui-kit` mostra le pubblicazioni. Per collegare una cartella si usa `vercel link --yes --scope alessiomontebello90s-projects`, che crea il progetto con il nome della cartella; prima del push si controlla `.vercel/project.json`. Il 26/12/2026 un `vercel link` con «Link to existing project? yes» aveva pubblicato AM UI al posto del portfolio (Milestone 11 e 12 del diario). Niente variabili d'ambiente scaricate (`.env.local`): AM UI non ne ha.
- Nei comandi da incollare nel terminale niente commenti `#`: in zsh non valgono come commenti, e un apostrofo apre delle virgolette.
- L'indirizzo pubblico è scritto in `index.html` (`canonical`, `og:url`, `og:image`): se cambia, va aggiornato lì. `public/social-preview.png` (1280×640) è l'anteprima dei link condivisi e di GitHub, dove si carica a mano (Settings → General → Social preview). Le schermate del README sono in `docs/`, fatte dalla build vera: vanno rifatte quando l'aspetto cambia.
- Nel terminale l'account `gh` attivo non è quello personale: identità e credenziali dell'account personale sono impostate nella configurazione locale di questa repo.
- Modifiche alla configurazione di git, commit e push li fa Alessio, oppure si fanno solo su sua richiesta esplicita.

## Memoria del progetto

Leggi `docs/learning-log.md` quando riprendi il lavoro. Aggiornalo dopo una milestone con concetti spiegati, decisioni e il prossimo piccolo argomento da affrontare. È una memoria scritta del progetto, non un addestramento automatico del modello.
