type SectionHeadProps = {
  /** L'id del titolo, che la sezione usa per darsi un nome (aria-labelledby). */
  titleId: string;
  kicker: string;
  title: string;
  lead: string;
};

/** L'apertura di una sezione: l'etichetta con la linea che si disegna scorrendo, il titolo e il sommario. */
export function SectionHead({ titleId, kicker, title, lead }: SectionHeadProps) {
  return (
    <header className="section-head">
      <p className="section-head__kicker">
        <span>{kicker}</span>
        <span className="section-head__rule" aria-hidden="true" />
      </p>
      <h2 id={titleId}>{title}</h2>
      <p className="section-head__lead">{lead}</p>
    </header>
  );
}
