import { Button } from "../components/Button/Button";

export function ButtonExample() {
  return (
    <>
      <Button variant="primary">Salva</Button>
      <Button variant="secondary">Annulla</Button>
      <Button variant="quiet">Leggi le note</Button>
      <Button variant="primary" disabled>
        Invia
      </Button>
    </>
  );
}
