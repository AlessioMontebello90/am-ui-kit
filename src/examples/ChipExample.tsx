import { useState } from "react";
import { Chip } from "../components/Chip/Chip";

export function ChipExample() {
  const [react, setReact] = useState(true);
  const [typescript, setTypescript] = useState(false);

  return (
    <>
      <Chip selected={react} onClick={() => setReact(!react)}>
        React
      </Chip>
      <Chip
        selected={typescript}
        onClick={() => setTypescript(!typescript)}
      >
        TypeScript
      </Chip>
    </>
  );
}
