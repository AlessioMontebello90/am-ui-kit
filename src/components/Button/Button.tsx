import type { ComponentProps, ReactNode } from "react";
import "./Button.css";

/** Le varianti del pulsante, dalla più evidente alla più discreta. */
export type ButtonVariant = "primary" | "secondary" | "quiet";

type ButtonProps = ComponentProps<"button"> & {
  /** "primary" per l'azione principale (una per schermata), "quiet" per quelle minori. */
  variant?: ButtonVariant;
  /** Il testo del pulsante: obbligatorio, perché un pulsante senza nome non si capisce. */
  children: ReactNode;
};

export function Button({ variant = "secondary", type = "button", className, children, ...rest }: ButtonProps) {
  const classes = ["am-button", `am-button--${variant}`, className].filter(Boolean).join(" ");

  return (
    <button {...rest} type={type} className={classes}>
      {children}
    </button>
  );
}
