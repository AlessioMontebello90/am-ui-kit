# Diario di apprendimento

Questo file raccoglie i concetti affrontati costruendo AM UI. A ogni milestone si aggiungono spiegazioni brevi e un esercizio pratico; non è una trascrizione della chat. I concetti già visti in Contrasto AA si richiamano senza rispiegarli da capo.

## Percorso

Le tappe dalla creazione alla pubblicazione. Una tappa si spunta quando è verificata. Si sviluppa in locale con un commit a fine tappa; repo su GitHub, push e pubblicazione si fanno una sola volta, alla tappa 11.

- [x] 1. Il progetto nasce con Vite, React e TypeScript
- [ ] 2. Fondamenta editoriali: token, font ospitati in locale, tema chiaro e scuro con il cambio a cerchio
- [ ] 3. Button: varianti con union type e `children`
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
