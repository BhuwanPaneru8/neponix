import { useId } from "react";

/** Brand mark: an open book with the Himalaya across its pages (packages/design/brand/mark.svg). */
export function Logo({ size = 40, title }: { size?: number; title?: string }) {
  const gradId = useId();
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
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4c66ef" />
          <stop offset="1" stopColor="#262f6d" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${gradId})`} />
      <circle cx="45" cy="15" r="5" fill="#fba825" />
      <path d="M8 22 Q19 17.5 31 21.5 V49 Q19 45 8 49 Z" fill="#fff" />
      <path d="M33 21.5 Q45 17.5 56 22 V49 Q45 45 33 49 Z" fill="#fff" />
      <path
        d="M11.5 44 L21 33 L26 38 L31 32 L33 32 L38 27 L52.5 44 Q45 41.6 33 44.6 L31 44.6 Q19 41.6 11.5 44 Z"
        fill="#3649d6"
      />
      <path d="M38 27 L41.4 31 L38 30 L35.2 31.4 Z M21 33 L23.6 36 L21 35.2 L18.8 36 Z" fill="#c4d2ff" />
    </svg>
  );
}
