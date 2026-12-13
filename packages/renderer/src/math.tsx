import katex from "katex";
import { memo, useEffect, useRef, useState } from "react";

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
  // A display formula wider than the phone scrolls sideways; while it does, it takes keyboard focus
  // so it can be scrolled without a touch screen (WCAG 2.1.1). Formulas that fit add no tab stop.
  const box = useRef<HTMLElement | null>(null);
  const [scrolls, setScrolls] = useState(false);
  // biome-ignore lint/correctness/useExhaustiveDependencies: a new formula can overflow without its box resizing, so measure again.
  useEffect(() => {
    const el = box.current;
    if (!display || !el) return;
    const measure = () => setScrolls(el.scrollWidth > el.clientWidth + 1);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [display, html]);
  // Short inline expressions such as n(A∩B) stay on one line; long ones may wrap at operators so
  // they never overflow a small phone screen.
  const className = display
    ? "el-math el-math--display"
    : latex.length <= SHORT_INLINE
      ? "el-math el-math--nowrap"
      : "el-math";
  return (
    <Tag
      ref={(el: HTMLElement | null) => {
        box.current = el;
      }}
      className={className}
      tabIndex={scrolls ? 0 : undefined}
      // biome-ignore lint/security/noDangerouslySetInnerHtml: KaTeX output with trust disabled is safe markup.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});
