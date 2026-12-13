import { type Block, type Locale, stripTextMarkup } from "@elearning/contracts";
import { useId, useState } from "react";
import { InlinesView } from "./inlines.js";
import { MathView } from "./math.js";

type FormulaCardBlock = Extract<Block, { type: "formulaCard" }>;
type QuickCheckBlock = Extract<Block, { type: "quickCheck" }>;
type ExplorerBlock = Extract<Block, { type: "explorer" }>;

export function FormulaCardView({ block, locale }: { block: FormulaCardBlock; locale: Locale }) {
  return (
    <section className="el-formula-card" aria-label={block.title}>
      <div className="el-formula-card__head">
        <span className="el-formula-card__badge">{locale === "ne" ? "मुख्य सूत्र" : "Key formula"}</span>
        <h3 className="el-formula-card__title">{block.title}</h3>
      </div>
      <div className="el-formula-card__math">
        <MathView latex={block.latex} display />
      </div>
      {block.variables && block.variables.length > 0 ? (
        <dl className="el-formula-card__vars">
          {block.variables.map((v, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: variable list is ordered
            <div key={i} className="el-formula-card__var">
              <dt>
                <MathView latex={v.symbol} />
              </dt>
              <dd>{stripTextMarkup(v.meaning)}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {block.whenToUse ? (
        <p className="el-formula-card__tip">
          <strong>{locale === "ne" ? "कहिले प्रयोग गर्ने: " : "When to use: "}</strong>
          {stripTextMarkup(block.whenToUse)}
        </p>
      ) : null}
    </section>
  );
}

export function QuickCheckView({ block, locale }: { block: QuickCheckBlock; locale: Locale }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  const isAnswered = selected !== null;
  const isCorrect = selected === block.correct;

  return (
    <section className="el-quickcheck">
      <div className="el-quickcheck__head">
        <span className="el-quickcheck__badge">{locale === "ne" ? "तुरुन्त जाँच" : "Quick check"}</span>
        {block.hint ? (
          <button
            type="button"
            className="el-quickcheck__hint-btn"
            aria-expanded={showHint}
            onClick={() => setShowHint((h) => !h)}
          >
            {locale === "ne"
              ? showHint
                ? "संकेत लुकाउनुहोस्"
                : "संकेत हेर्नुहोस्"
              : showHint
                ? "Hide hint"
                : "Show hint"}
          </button>
        ) : null}
      </div>
      <p className="el-quickcheck__prompt">
        <InlinesView inlines={block.prompt} />
      </p>
      {showHint && block.hint ? (
        <p className="el-quickcheck__hint">
          <InlinesView inlines={block.hint} />
        </p>
      ) : null}
      <div className="el-quickcheck__options">
        {block.options.map((opt) => {
          const chosen = selected === opt.id;
          const right = opt.id === block.correct;
          const cls = !isAnswered
            ? "el-quickcheck__opt"
            : right
              ? "el-quickcheck__opt is-correct"
              : chosen
                ? "el-quickcheck__opt is-wrong"
                : "el-quickcheck__opt is-dim";
          return (
            <button
              key={opt.id}
              type="button"
              className={cls}
              aria-pressed={chosen}
              disabled={isAnswered}
              onClick={() => setSelected(opt.id)}
            >
              <InlinesView inlines={opt.text} />
            </button>
          );
        })}
      </div>
      {isAnswered ? (
        <div className={`el-quickcheck__feedback ${isCorrect ? "is-correct" : "is-wrong"}`}>
          <div className="el-quickcheck__status">
            <strong>
              {isCorrect
                ? locale === "ne"
                  ? "सही उत्तर!"
                  : "Correct!"
                : locale === "ne"
                  ? "फेरि हेरौं:"
                  : "Not quite:"}
            </strong>
            <button type="button" className="el-quickcheck__reset" onClick={() => setSelected(null)}>
              {locale === "ne" ? "फेरि प्रयास गर्नुहोस्" : "Try again"}
            </button>
          </div>
          <p className="el-quickcheck__explain">
            <InlinesView inlines={block.explanation} />
          </p>
        </div>
      ) : null}
    </section>
  );
}

// ── Interactive Explorers ────────────────────────────────────────────────────

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  const id = useId();
  return (
    <label htmlFor={id} className="el-explorer__slider">
      <span className="el-explorer__slider-head">
        <span>{label}</span>
        <strong>
          {value}
          {unit}
        </strong>
      </span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

function LinearGraphExplorer({ locale }: { locale: Locale }) {
  const [m, setM] = useState(1.5);
  const [c, setC] = useState(1);

  const w = 320;
  const h = 210;
  const pad = 24;
  const min = -6;
  const max = 6;
  const mapX = (x: number) => pad + ((x - min) / (max - min)) * (w - pad * 2);
  const mapY = (y: number) => pad + ((max - y) / (max - min)) * (h - pad * 2);

  const y1 = m * min + c;
  const y2 = m * max + c;

  return (
    <div className="el-explorer__body">
      <div className="el-explorer__controls">
        <Slider
          label={locale === "ne" ? "ढलान (m)" : "Slope (m)"}
          value={m}
          min={-4}
          max={4}
          step={0.5}
          onChange={setM}
        />
        <Slider
          label={locale === "ne" ? "y-अन्तखण्ड (c)" : "y-intercept (c)"}
          value={c}
          min={-5}
          max={5}
          step={1}
          onChange={setC}
        />
      </div>
      <div className="el-explorer__readout">
        <MathView latex={`y = ${m}x ${c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`}`} />
        <span className="el-explorer__pill">y-int: (0, {c})</span>
        <span className="el-explorer__pill">
          {m === 0 ? (locale === "ne" ? "तेर्सो रेखा" : "Horizontal") : `x-int: (${(-c / m).toFixed(1)}, 0)`}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="el-diagram__svg"
        role="img"
        aria-label="Interactive linear graph"
      >
        <rect x={pad} y={pad} width={w - pad * 2} height={h - pad * 2} className="el-diagram__grid-box" />
        <line x1={pad} y1={mapY(0)} x2={w - pad} y2={mapY(0)} className="el-diagram__axis" />
        <line x1={mapX(0)} y1={pad} x2={mapX(0)} y2={h - pad} className="el-diagram__axis" />
        <clipPath id="lin-clip">
          <rect x={pad} y={pad} width={w - pad * 2} height={h - pad * 2} />
        </clipPath>
        <line
          x1={mapX(min)}
          y1={mapY(y1)}
          x2={mapX(max)}
          y2={mapY(y2)}
          clipPath="url(#lin-clip)"
          stroke="var(--color-primary)"
          strokeWidth={2.5}
        />
        <circle cx={mapX(0)} cy={mapY(c)} r={4.5} fill="var(--color-success)" />
      </svg>
    </div>
  );
}

function CompoundInterestExplorer({ locale }: { locale: Locale }) {
  const [p, setP] = useState(10000);
  const [r, setR] = useState(10);
  const [t, setT] = useState(3);

  const si = Math.round((p * r * t) / 100);
  const ciAnnual = Math.round(p * ((1 + r / 100) ** t - 1));
  const ciHalf = Math.round(p * ((1 + r / 200) ** (2 * t) - 1));
  const maxInt = Math.max(1, ciHalf);

  return (
    <div className="el-explorer__body">
      <div className="el-explorer__controls">
        <Slider
          label={locale === "ne" ? "सावाँ (P)" : "Principal (P)"}
          value={p}
          min={2000}
          max={50000}
          step={2000}
          unit=" Rs."
          onChange={setP}
        />
        <Slider
          label={locale === "ne" ? "दर (R)" : "Rate (R)"}
          value={r}
          min={4}
          max={20}
          step={1}
          unit="%"
          onChange={setR}
        />
        <Slider
          label={locale === "ne" ? "समय (T)" : "Time (T)"}
          value={t}
          min={1}
          max={10}
          step={1}
          unit={locale === "ne" ? " वर्ष" : " yr"}
          onChange={setT}
        />
      </div>
      <div className="el-barchart">
        {[
          {
            label: locale === "ne" ? "साधारण ब्याज (SI)" : "Simple Interest (SI)",
            val: si,
            color: "var(--color-text-muted)",
          },
          {
            label: locale === "ne" ? "वार्षिक चक्रवृद्धि (CI)" : "Annual Compound (CI)",
            val: ciAnnual,
            color: "var(--color-primary)",
          },
          {
            label: locale === "ne" ? "अर्धवार्षिक चक्रवृद्धि" : "Half-Yearly Compound",
            val: ciHalf,
            color: "var(--color-success)",
          },
        ].map((row) => (
          <div key={row.label} className="el-barchart__row">
            <div className="el-barchart__head">
              <span className="el-barchart__label">{row.label}</span>
              <span className="el-barchart__val">Rs. {row.val.toLocaleString("en")}</span>
            </div>
            <div className="el-barchart__track">
              <span
                className="el-barchart__fill"
                style={{
                  width: `${Math.max(4, Math.round((row.val / maxInt) * 100))}%`,
                  background: row.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OhmsLawExplorer({ locale }: { locale: Locale }) {
  const [v, setV] = useState(12);
  const [r, setR] = useState(4);
  const current = v / r;
  const power = v * current;
  const glow = Math.min(1, current / 6);

  return (
    <div className="el-explorer__body">
      <div className="el-explorer__controls">
        <Slider
          label={locale === "ne" ? "भोल्टेज (V)" : "Voltage (V)"}
          value={v}
          min={1}
          max={24}
          step={1}
          unit=" V"
          onChange={setV}
        />
        <Slider
          label={locale === "ne" ? "अवरोध (R)" : "Resistance (R)"}
          value={r}
          min={1}
          max={20}
          step={1}
          unit=" Ω"
          onChange={setR}
        />
      </div>
      <div className="el-explorer__readout">
        <span className="el-explorer__pill">I = V/R = {current.toFixed(2)} A</span>
        <span className="el-explorer__pill">P = VI = {power.toFixed(1)} W</span>
      </div>
      <svg viewBox="0 0 320 130" className="el-diagram__svg" role="img" aria-label="Ohm's law circuit">
        <rect
          x={44}
          y={24}
          width={232}
          height={82}
          rx={10}
          fill="none"
          stroke="var(--color-border-strong)"
          strokeWidth={2.5}
        />
        {/* Battery on left */}
        <rect x={30} y={48} width={28} height={34} fill="var(--color-surface)" />
        <line x1={32} y1={58} x2={56} y2={58} stroke="var(--color-primary)" strokeWidth={3} />
        <line x1={38} y1={70} x2={50} y2={70} stroke="var(--color-primary)" strokeWidth={2} />
        <text x={24} y={68} textAnchor="end" className="el-diagram__label">
          {v}V
        </text>
        {/* Resistor on bottom */}
        <rect
          x={125}
          y={96}
          width={70}
          height={20}
          rx={4}
          fill="var(--color-surface-sunken)"
          stroke="var(--color-text-muted)"
        />
        <text x={160} y={110} textAnchor="middle" className="el-diagram__tick">
          R = {r}Ω
        </text>
        {/* Bulb on top */}
        <circle
          cx={160}
          cy={24}
          r={16}
          fill={`rgba(245, 134, 12, ${0.15 + glow * 0.75})`}
          stroke="var(--color-warning)"
          strokeWidth={2}
        />
        <text x={160} y={54} textAnchor="middle" className="el-diagram__label">
          I = {current.toFixed(2)} A
        </text>
      </svg>
    </div>
  );
}

function QuadraticExplorer({ locale }: { locale: Locale }) {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [c, setC] = useState(-3);
  const safeA = a === 0 ? 1 : a;
  const disc = b * b - 4 * safeA * c;
  const vx = -b / (2 * safeA);
  const vy = safeA * vx * vx + b * vx + c;

  const w = 320;
  const h = 210;
  const pad = 24;
  const min = -6;
  const max = 6;
  const mapX = (x: number) => pad + ((x - min) / (max - min)) * (w - pad * 2);
  const mapY = (y: number) => pad + ((max - y) / (max - min)) * (h - pad * 2);
  const pts: string[] = [];
  for (let x = min; x <= max; x += 0.25) {
    const y = safeA * x * x + b * x + c;
    pts.push(`${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`);
  }

  const rootText =
    disc > 0
      ? `x = ${((-b - Math.sqrt(disc)) / (2 * safeA)).toFixed(2)}, ${((-b + Math.sqrt(disc)) / (2 * safeA)).toFixed(2)}`
      : disc === 0
        ? `x = ${vx.toFixed(2)}`
        : locale === "ne"
          ? "वास्तविक मूल छैन"
          : "No real roots";

  return (
    <div className="el-explorer__body">
      <div className="el-explorer__controls">
        <Slider label="a" value={safeA} min={-3} max={3} step={1} onChange={(v) => setA(v === 0 ? 1 : v)} />
        <Slider label="b" value={b} min={-6} max={6} step={1} onChange={setB} />
        <Slider label="c" value={c} min={-6} max={6} step={1} onChange={setC} />
      </div>
      <div className="el-explorer__readout">
        <span className="el-explorer__pill">Δ = {disc}</span>
        <span className="el-explorer__pill">
          Vertex: ({vx.toFixed(1)}, {vy.toFixed(1)})
        </span>
        <span className="el-explorer__pill">{rootText}</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="el-diagram__svg" role="img" aria-label="Quadratic parabola">
        <rect x={pad} y={pad} width={w - pad * 2} height={h - pad * 2} className="el-diagram__grid-box" />
        <line x1={pad} y1={mapY(0)} x2={w - pad} y2={mapY(0)} className="el-diagram__axis" />
        <line x1={mapX(0)} y1={pad} x2={mapX(0)} y2={h - pad} className="el-diagram__axis" />
        <clipPath id="quad-clip">
          <rect x={pad} y={pad} width={w - pad * 2} height={h - pad * 2} />
        </clipPath>
        <polyline
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth={2.5}
          clipPath="url(#quad-clip)"
          points={pts.join(" ")}
        />
        <circle cx={mapX(vx)} cy={mapY(vy)} r={4.5} fill="var(--color-warning)" clipPath="url(#quad-clip)" />
      </svg>
    </div>
  );
}

function LensFormulaExplorer({ locale }: { locale: Locale }) {
  const [f, setF] = useState(15);
  const [u, setU] = useState(30);
  // Lens equation: 1/v = 1/f - 1/u (with u > 0 object on left)
  const denom = u - f;
  const v = denom === 0 ? null : (f * u) / denom;
  const mag = v === null ? null : -v / u;

  const lensX = 160;
  const axisY = 90;
  const scale = 2.2;
  const objX = Math.max(16, lensX - u * scale);
  const fRightX = lensX + f * scale;
  const fLeftX = lensX - f * scale;
  const imgX = v === null ? null : Math.min(308, Math.max(16, lensX + v * scale));
  const objH = 34;
  const imgH = mag === null ? 0 : Math.max(-50, Math.min(50, objH * mag));

  return (
    <div className="el-explorer__body">
      <div className="el-explorer__controls">
        <Slider
          label={locale === "ne" ? "फोकस दूरी (f)" : "Focal length (f)"}
          value={f}
          min={8}
          max={25}
          step={1}
          unit=" cm"
          onChange={setF}
        />
        <Slider
          label={locale === "ne" ? "वस्तु दूरी (u)" : "Object distance (u)"}
          value={u}
          min={5}
          max={55}
          step={1}
          unit=" cm"
          onChange={setU}
        />
      </div>
      <div className="el-explorer__readout">
        <span className="el-explorer__pill">v = {v === null ? "∞" : `${v.toFixed(1)} cm`}</span>
        <span className="el-explorer__pill">
          {v === null
            ? locale === "ne"
              ? "अनन्तमा प्रतिबिम्ब"
              : "Image at infinity"
            : v > 0
              ? locale === "ne"
                ? "वास्तविक र उल्टो"
                : "Real & Inverted"
              : locale === "ne"
                ? "आभासी र सुल्टो"
                : "Virtual & Erect"}
        </span>
        {mag !== null ? <span className="el-explorer__pill">|m| = {Math.abs(mag).toFixed(2)}×</span> : null}
      </div>
      <svg viewBox="0 0 320 180" className="el-diagram__svg" role="img" aria-label="Convex lens ray diagram">
        <line x1={8} y1={axisY} x2={312} y2={axisY} className="el-diagram__axis" />
        {/* Convex lens */}
        <path
          d="M 160 22 Q 174 90 160 158 Q 146 90 160 22 Z"
          fill="var(--color-primary-soft)"
          stroke="var(--color-primary)"
          strokeWidth={2}
        />
        {/* Focal points */}
        <circle cx={fLeftX} cy={axisY} r={3} fill="var(--color-text-muted)" />
        <text x={fLeftX} y={axisY + 14} textAnchor="middle" className="el-diagram__tick">
          F
        </text>
        <circle cx={fRightX} cy={axisY} r={3} fill="var(--color-text-muted)" />
        <text x={fRightX} y={axisY + 14} textAnchor="middle" className="el-diagram__tick">
          F
        </text>
        {/* Object arrow */}
        <line
          x1={objX}
          y1={axisY}
          x2={objX}
          y2={axisY - objH}
          stroke="var(--color-success)"
          strokeWidth={3}
        />
        <circle cx={objX} cy={axisY - objH} r={3.5} fill="var(--color-success)" />
        {/* Principal ray through optical center and parallel ray through F */}
        <line
          x1={objX}
          y1={axisY - objH}
          x2={lensX}
          y2={axisY - objH}
          stroke="var(--color-warning)"
          strokeWidth={1.5}
        />
        {imgX !== null ? (
          <>
            <line
              x1={lensX}
              y1={axisY - objH}
              x2={imgX}
              y2={axisY - imgH}
              stroke="var(--color-warning)"
              strokeWidth={1.5}
              strokeDasharray={v !== null && v < 0 ? "4 3" : undefined}
            />
            <line
              x1={objX}
              y1={axisY - objH}
              x2={imgX}
              y2={axisY - imgH}
              stroke="var(--color-primary)"
              strokeWidth={1.5}
              strokeDasharray={v !== null && v < 0 ? "4 3" : undefined}
            />
            <line
              x1={imgX}
              y1={axisY}
              x2={imgX}
              y2={axisY - imgH}
              stroke="var(--color-danger)"
              strokeWidth={3}
            />
            <circle cx={imgX} cy={axisY - imgH} r={3.5} fill="var(--color-danger)" />
          </>
        ) : null}
      </svg>
    </div>
  );
}

export function ExplorerView({ block, locale }: { block: ExplorerBlock; locale: Locale }) {
  return (
    <section className="el-explorer" aria-label={block.title}>
      <div className="el-explorer__head">
        <span className="el-explorer__badge">
          {locale === "ne" ? "अन्तर्क्रियात्मक अभ्यास" : "Interactive lab"}
        </span>
        <h3 className="el-explorer__title">{block.title}</h3>
        {block.description ? <p className="el-explorer__desc">{block.description}</p> : null}
      </div>
      {block.kind === "linearGraph" ? <LinearGraphExplorer locale={locale} /> : null}
      {block.kind === "compoundInterest" ? <CompoundInterestExplorer locale={locale} /> : null}
      {block.kind === "ohmsLaw" ? <OhmsLawExplorer locale={locale} /> : null}
      {block.kind === "quadratic" ? <QuadraticExplorer locale={locale} /> : null}
      {block.kind === "lensFormula" ? <LensFormulaExplorer locale={locale} /> : null}
    </section>
  );
}
