import type { ComponentProps, ReactNode } from "react";
import "./Chip.css";

type ChipProps = ComponentProps<"button"> & {
  /** Se il chip è acceso. Lo decide chi lo usa, che di solito lo cambia nell'onClick. */
  selected: boolean;
  /** Il testo del chip: obbligatorio, come nel Button. */
  children: ReactNode;
};

export function Chip({ selected, type = "button", className, children, ...rest }: ChipProps) {
  const classes = ["am-chip", className].filter(Boolean).join(" ");

  return (
    <button {...rest} type={type} className={classes} aria-pressed={selected}>
      {selected && (
        <svg className="am-chip__check" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8.5 6.5 12 13 4.5" />
        </svg>
      )}
      {children}
    </button>
  );
}
