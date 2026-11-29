/**
 * Brand mark (D-073): the founder's N with two triangles beside it, white on brand blue.
 * Same geometry as packages/design/brand/mark.svg.
 */
export function Logo({ size = 40, title }: { size?: number; title?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className="logo"
    >
      <rect width="64" height="64" rx="16" fill="#2f45c9" />
      <g fill="#fff" transform="translate(12 18.04) scale(0.04717)">
        <path d="M0 0H142L432 380V0H552V592H432L128 195V592H0Z" />
        <path d="M574 0V292H848Z" />
        <path d="M574 300V592H848Z" />
      </g>
    </svg>
  );
}
