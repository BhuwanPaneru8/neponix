/**
 * Brand mark (D-073, D-130): the founder's N with two triangles beside it, drawn in the current
 * text colour on a clear background, so it is ink on light pages and white on dark ones. Never on a
 * coloured tile. Same geometry as packages/design/brand/mark.svg.
 */
export function Logo({ size = 28, title }: { size?: number; title?: string }) {
  return (
    <svg
      width={Math.round(size * (848 / 592))}
      height={size}
      viewBox="0 0 848 592"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className="logo"
      fill="currentColor"
    >
      <path d="M0 0H142L432 380V0H552V592H432L128 195V592H0Z" />
      <path d="M574 0V292H848Z" />
      <path d="M574 300V592H848Z" />
    </svg>
  );
}
