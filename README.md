# AM UI

Un piccolo design system React in stile editoriale: Button, Chip, Card, Tabs e Dialog, presentati da una vetrina dove si provano dal vivo, se ne copia il codice e se ne leggono le note di accessibilità. Tema chiaro e scuro e una rivista in 3D da ruotare con il mouse o con le frecce.

> **In costruzione.** Il percorso, tappa per tappa, è nel [diario di apprendimento](docs/learning-log.md).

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

React 19, TypeScript 7 in modalità strict, Vite 8. Font Fraunces e Instrument Sans, ospitati con Fontsource.
