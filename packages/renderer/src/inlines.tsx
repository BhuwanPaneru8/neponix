import { expandTextMarkup, type Inline } from "@elearning/contracts";
import { Fragment, type ReactNode } from "react";
import { MathView } from "./math.js";

function renderInline(inline: Inline, key: number): ReactNode {
  if (inline.t === "math") return <MathView key={key} latex={inline.v} />;
  let node: ReactNode = inline.v;
  for (const mark of inline.marks ?? []) {
    node = mark === "bold" ? <strong>{node}</strong> : mark === "italic" ? <em>{node}</em> : <u>{node}</u>;
  }
  return <Fragment key={key}>{node}</Fragment>;
}

export function InlinesView({ inlines }: { inlines: readonly Inline[] }) {
  // Lessons published before D-153 may still hold "**bold**" or "{{term|gloss}}" as raw text.
  return <>{expandTextMarkup(inlines).map(renderInline)}</>;
}
