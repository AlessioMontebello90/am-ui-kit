import { Button } from "../components/Button/Button";
import { Card } from "../components/Card/Card";

export function CardExample() {
  return (
    <Card
      kicker="In evidenza"
      heading="Componenti, impaginati come una rivista"
      tilt
    >
      <p>Dentro c'è posto per testo, link e pulsanti.</p>
      <Button variant="quiet">Salva per dopo</Button>
    </Card>
  );
}
