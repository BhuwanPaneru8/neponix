import katex from "katex";
import { memo } from "react";

/**
 * Renders LaTeX with KaTeX. `trust: false` blocks HTML-producing commands, so author input can
 * never inject markup; invalid LaTeX renders as a visible error instead of throwing.
 */
// About the width of n(A∩B)=10. Longer expressions must stay able to wrap, or they widen the page on
// small phones (seen in end-to-end tests: a 33-character formula pushed the action bar off screen).
const SHORT_INLINE = 16;

export const MathView = memo(function MathView({
  latex,
  display = false,
}: {
  latex: string;
  display?: boolean;
}) {
  const html = katex.renderToString(latex, {
    displayMode: display,
    throwOnError: false,
    trust: false,
    strict: "ignore",
    output: "htmlAndMathml",
  });
  const Tag = display ? "div" : "span";
  // Short inline expressions such as n(A∩B) stay on one line; long ones may wrap at operators so
  // they never overflow a small phone screen.
  const className = display
    ? "el-math el-math--display"
    : latex.length <= SHORT_INLINE
      ? "el-math el-math--nowrap"
      : "el-math";
  return (
    <Tag
      className={className}
      // biome-ignore lint/security/noDangerouslySetInnerHtml: KaTeX output with trust disabled is safe markup.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});
