import { useRef, useState } from "react";
import { Button } from "./components/Button/Button";

type CopyState = "idle" | "copied" | "failed";

// Record<CopyState, string>: un messaggio per ogni stato. Se un giorno se ne aggiunge uno, TypeScript chiede il suo testo.
const MESSAGES: Record<CopyState, string> = {
  idle: "",
  copied: "Copiato negli appunti.",
  failed: "Copia non riuscita: seleziona il codice e copialo a mano.",
};

type CodeBlockProps = {
  /** Il nome del file, mostrato sopra il codice. */
  file: string;
  code: string;
};

/** Il codice di un esempio, con il pulsante per copiarlo. */
export function CodeBlock({ file, code }: CodeBlockProps) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | undefined>(undefined);
  const fileId = `file-${file}`;
  const text = code.trimEnd();

  async function copy() {
    window.clearTimeout(timer.current);

    try {
      // writeText non copia all'istante: restituisce una Promise, e await aspetta che il browser abbia finito.
      await navigator.clipboard.writeText(text);
      setState("copied");
      // Dopo tre secondi il messaggio sparisce, così una nuova copia viene annunciata di nuovo.
      timer.current = window.setTimeout(() => setState("idle"), 3000);
    } catch {
      setState("failed");
    }
  }

  return (
    <div className="code-block">
      <div className="code-block__bar">
        <p className="code-block__file" id={fileId}>
          {file}
        </p>
        <p className="code-block__status" role="status">
          {MESSAGES[state]}
        </p>
        <Button variant="quiet" aria-describedby={fileId} onClick={copy}>
          Copia
        </Button>
      </div>
      <pre className="code-block__code">
        <code>{text}</code>
      </pre>
    </div>
  );
}
