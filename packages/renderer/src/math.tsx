import katex from "katex";
import { memo } from "react";

/**
 * Renders LaTeX with KaTeX. `trust: false` blocks HTML-producing commands, so author input can
 * never inject markup; invalid LaTeX renders as a visible error instead of throwing.
 */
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
  return (
    <Tag
      className={display ? "el-math el-math--display" : "el-math"}
      // biome-ignore lint/security/noDangerouslySetInnerHtml: KaTeX output with trust disabled is safe markup.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});
