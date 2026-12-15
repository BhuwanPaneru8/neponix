import type { ReactNode } from "react";

function Spot({ children }: { children: ReactNode }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

/** Chapter notes & formulas spot illustration. */
export function NotesGraphic() {
  return (
    <Spot>
      <rect x="5" y="3" width="18" height="22" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 9h10M9 13h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="9" y="17" width="10" height="4" rx="1.2" fill="currentColor" fillOpacity="0.18" />
    </Spot>
  );
}

/** Board model paper + solutions spot illustration. */
export function PapersGraphic() {
  return (
    <Spot>
      <path
        d="M7 4h9l5 5v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M16 4v5h5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path
        d="m10 17 2.2 2.2L17.5 14"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Spot>
  );
}

/** Practice quiz cards spot illustration. */
export function PracticeGraphic() {
  return (
    <Spot>
      <rect x="4" y="6" width="20" height="16" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="9.5" cy="11.5" r="1.5" fill="currentColor" />
      <path d="M13 11.5h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="9.5" cy="16.5" r="1.5" fill="currentColor" fillOpacity="0.4" />
      <path
        d="M13 16.5h5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
    </Spot>
  );
}

/** Timed mock test stopwatch spot illustration. */
export function MocksGraphic() {
  return (
    <Spot>
      <circle cx="14" cy="15" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path d="M11 3h6M14 3v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 15V10.5M14 15l3.5 2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </Spot>
  );
}

/** CDC 2078 GPA grade distribution spot illustration. */
export function GpaGraphic() {
  return (
    <Spot>
      <rect x="4" y="15" width="4.5" height="9" rx="1.2" fill="currentColor" fillOpacity="0.3" />
      <rect x="11.5" y="10" width="4.5" height="14" rx="1.2" fill="currentColor" fillOpacity="0.6" />
      <rect x="19" y="5" width="4.5" height="19" rx="1.2" fill="currentColor" />
      <path d="M3 24.5h22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </Spot>
  );
}

/** BS-AD Nepal Exam Calendar spot illustration. */
export function CalendarGraphic() {
  return (
    <Spot>
      <rect x="4" y="6" width="20" height="18" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 11.5h20M9.5 4v4M18.5 4v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="15.5" y="15" width="4.5" height="4.5" rx="1" fill="currentColor" />
    </Spot>
  );
}

/** Custom test builder sliders spot illustration. */
export function CustomTestGraphic() {
  return (
    <Spot>
      <path d="M5 9h18M5 19h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle
        cx="10"
        cy="9"
        r="2.6"
        fill="var(--color-surface, #ffffff)"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle
        cx="18"
        cy="19"
        r="2.6"
        fill="var(--color-surface, #ffffff)"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M5 14h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.4" />
    </Spot>
  );
}
