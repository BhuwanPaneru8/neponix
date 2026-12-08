import type { Block, DiagramSpec, DiagramTone, Locale } from "@elearning/contracts";
import { type ReactNode, useState } from "react";

type DiagramBlock = Extract<Block, { type: "diagram" }>;
type VennSpec = Extract<DiagramSpec, { kind: "venn2" }>;
type CoordinateSpec = Extract<DiagramSpec, { kind: "coordinate" }>;
type FlowchartSpec = Extract<DiagramSpec, { kind: "flowchart" }>;
type BarChartSpec = Extract<DiagramSpec, { kind: "barChart" }>;
type GeometrySpec = Extract<DiagramSpec, { kind: "geometry" }>;

const TONE_COLOR: Record<DiagramTone, string> = {
  primary: "var(--color-primary)",
  success: "var(--color-success)",
  warning: "var(--color-warning)",
  danger: "var(--color-danger)",
  neutral: "var(--color-text-muted)",
};

const toneColor = (tone?: DiagramTone) => TONE_COLOR[tone ?? "primary"];

function VennDiagram({ spec, locale }: { spec: VennSpec; locale: Locale }) {
  const [active, setActive] = useState<"onlyA" | "both" | "onlyB" | "outside" | null>(null);
  const toggle = (region: "onlyA" | "both" | "onlyB" | "outside") =>
    setActive((prev) => (prev === region ? null : region));

  const labels = {
    onlyA: locale === "ne" ? `${spec.aLabel} मात्र` : `Only ${spec.aLabel}`,
    both: locale === "ne" ? `${spec.aLabel} र ${spec.bLabel} दुवै` : `Both ${spec.aLabel} & ${spec.bLabel}`,
    onlyB: locale === "ne" ? `${spec.bLabel} मात्र` : `Only ${spec.bLabel}`,
    outside: locale === "ne" ? "दुवै बाहिर (पूरक)" : "Neither (complement)",
  };

  const values = {
    onlyA: spec.onlyA,
    both: spec.both,
    onlyB: spec.onlyB,
    outside: spec.outside ?? "0",
  };

  // Circle centers: A=(136, 114), B=(224, 114), r=68 -> distance=88 < 136, clean overlap
  return (
    <div className="el-venn">
      <svg
        viewBox="0 0 360 224"
        className="el-diagram__svg"
        role="img"
        aria-label={`${spec.aLabel} and ${spec.bLabel} Venn diagram`}
      >
        <defs>
          <clipPath id="venn-clip-a">
            <circle cx={136} cy={114} r={68} />
          </clipPath>
        </defs>
        <rect
          x={8}
          y={8}
          width={344}
          height={208}
          rx={10}
          className={`el-venn__box${active === "outside" ? " is-active" : ""}`}
        />
        <text x={22} y={28} className="el-diagram__label el-diagram__label--muted">
          {spec.universalLabel ?? "U"}
        </text>
        <circle
          cx={136}
          cy={114}
          r={68}
          className={`el-venn__circle el-venn__circle--a${active === "onlyA" ? " is-active" : ""}`}
        />
        <circle
          cx={224}
          cy={114}
          r={68}
          className={`el-venn__circle el-venn__circle--b${active === "onlyB" ? " is-active" : ""}`}
        />
        {/* Intersection lens clipped to Circle A */}
        <circle
          cx={224}
          cy={114}
          r={68}
          clipPath="url(#venn-clip-a)"
          className={`el-venn__both${active === "both" ? " is-active" : ""}`}
        />
        <text x={106} y={38} textAnchor="middle" className="el-diagram__title">
          {spec.aLabel}
        </text>
        <text x={254} y={38} textAnchor="middle" className="el-diagram__title">
          {spec.bLabel}
        </text>
        <text x={108} y={119} textAnchor="middle" className="el-venn__val" pointerEvents="none">
          {spec.onlyA}
        </text>
        <text x={180} y={119} textAnchor="middle" className="el-venn__val" pointerEvents="none">
          {spec.both}
        </text>
        <text x={252} y={119} textAnchor="middle" className="el-venn__val" pointerEvents="none">
          {spec.onlyB}
        </text>
        {spec.outside ? (
          <text x={334} y={200} textAnchor="end" className="el-diagram__label" pointerEvents="none">
            {spec.outside}
          </text>
        ) : null}
      </svg>
      <div className="el-venn__controls">
        {(["onlyA", "both", "onlyB", ...(spec.outside ? (["outside"] as const) : [])] as const).map(
          (region) => (
            <button
              key={region}
              type="button"
              className={`el-venn__chip${active === region ? " is-active" : ""}`}
              aria-pressed={active === region}
              onClick={() => toggle(region)}
            >
              <span>{labels[region]}:</span> <strong>{values[region]}</strong>
            </button>
          ),
        )}
      </div>
    </div>
  );
}

function CoordinateDiagram({ spec }: { spec: CoordinateSpec }) {
  const [xMin, xMax] = spec.xRange;
  const [yMin, yMax] = spec.yRange;
  const padL = 40;
  const padR = 20;
  const padT = 18;
  const padB = 28;
  const w = 360;
  const h = 230;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const dx = xMax - xMin || 1;
  const dy = yMax - yMin || 1;

  const mapX = (x: number) => padL + ((x - xMin) / dx) * plotW;
  const mapY = (y: number) => padT + ((yMax - y) / dy) * plotH;

  const xAxisY = yMin <= 0 && yMax >= 0 ? mapY(0) : padT + plotH;
  const yAxisX = xMin <= 0 && xMax >= 0 ? mapX(0) : padL;

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="el-diagram__svg" role="img" aria-label="Coordinate graph">
        {/* Subtle outer frame */}
        <rect x={padL} y={padT} width={plotW} height={plotH} className="el-diagram__grid-box" />
        {/* Axes */}
        <line x1={padL} y1={xAxisY} x2={padL + plotW} y2={xAxisY} className="el-diagram__axis" />
        <line x1={yAxisX} y1={padT} x2={yAxisX} y2={padT + plotH} className="el-diagram__axis" />
        <text x={padL + plotW - 4} y={xAxisY - 5} textAnchor="end" className="el-diagram__tick">
          x
        </text>
        <text x={yAxisX + 6} y={padT + 12} className="el-diagram__tick">
          y
        </text>
        <text x={padL} y={h - 8} className="el-diagram__tick">
          {xMin}
        </text>
        <text x={padL + plotW} y={h - 8} textAnchor="end" className="el-diagram__tick">
          {xMax}
        </text>
        <text x={padL - 6} y={padT + 6} textAnchor="end" className="el-diagram__tick">
          {yMax}
        </text>
        <text x={padL - 6} y={padT + plotH} textAnchor="end" className="el-diagram__tick">
          {yMin}
        </text>
        {spec.curves.map((curve, idx) => (
          <polyline
            // biome-ignore lint/suspicious/noArrayIndexKey: ordered curve list
            key={idx}
            fill="none"
            stroke={toneColor(curve.tone)}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            points={curve.points.map(([x, y]) => `${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`).join(" ")}
          />
        ))}
        {(spec.points ?? []).map((pt, idx) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: ordered point list
          <g key={idx}>
            <circle cx={mapX(pt.x)} cy={mapY(pt.y)} r={4} className="el-diagram__dot" />
            <text x={mapX(pt.x) + 6} y={mapY(pt.y) - 6} className="el-diagram__label">
              {pt.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="el-diagram__legend">
        {spec.curves.map((curve, idx) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: ordered curve list
          <span key={idx} className="el-diagram__legend-item">
            <span className="el-diagram__swatch" style={{ background: toneColor(curve.tone) }} />
            {curve.label}
          </span>
        ))}
      </div>
    </div>
  );
}

function FlowchartDiagram({ spec }: { spec: FlowchartSpec }) {
  const dir = spec.direction ?? "vertical";
  return (
    <div className={`el-flow el-flow--${dir}`}>
      {spec.steps.map((s, idx) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: ordered steps
        <div key={idx} className="el-flow__item">
          <div className={`el-flow__box el-flow__box--${s.tone ?? "primary"}`}>
            <div className="el-flow__label">{s.label}</div>
            {s.detail ? <div className="el-flow__detail">{s.detail}</div> : null}
          </div>
          {idx < spec.steps.length - 1 ? (
            <span className="el-flow__arrow" aria-hidden>
              {dir === "horizontal" ? "→" : "↓"}
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function BarChartDiagram({ spec }: { spec: BarChartSpec }) {
  const maxVal = Math.max(1, ...spec.bars.map((b) => Math.abs(b.value)));
  return (
    <div className="el-barchart">
      {spec.bars.map((b, idx) => {
        const pct = Math.max(4, Math.round((Math.abs(b.value) / maxVal) * 100));
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: ordered bars
          <div key={idx} className="el-barchart__row">
            <div className="el-barchart__head">
              <span className="el-barchart__label">{b.label}</span>
              <span className="el-barchart__val">
                {b.value}
                {spec.unit ? ` ${spec.unit}` : ""}
              </span>
            </div>
            <div className="el-barchart__track" aria-hidden>
              <span
                className="el-barchart__fill"
                style={{ width: `${pct}%`, background: toneColor(b.tone) }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function GeometryDiagram({ spec }: { spec: GeometrySpec }) {
  if (spec.shape === "rightTriangle") {
    return (
      <svg viewBox="0 0 320 200" className="el-diagram__svg" role="img" aria-label="Right triangle">
        <polygon points="60,165 250,165 60,40" className="el-geom__shape" />
        {/* Right-angle square */}
        <polyline points="60,147 78,147 78,165" className="el-geom__mark" />
        {/* Angle arc at bottom-right */}
        <path d="M 220 165 A 30 30 0 0 0 225 148" className="el-geom__mark" />
        {spec.aLabel ? (
          <text x={44} y={106} textAnchor="end" className="el-diagram__label">
            {spec.aLabel}
          </text>
        ) : null}
        {spec.bLabel ? (
          <text x={155} y={186} textAnchor="middle" className="el-diagram__label">
            {spec.bLabel}
          </text>
        ) : null}
        {spec.cLabel ? (
          <text x={170} y={92} className="el-diagram__label">
            {spec.cLabel}
          </text>
        ) : null}
        {spec.angleLabel ? (
          <text x={208} y={156} textAnchor="end" className="el-diagram__label">
            {spec.angleLabel}
          </text>
        ) : null}
      </svg>
    );
  }
  if (spec.shape === "circle") {
    return (
      <svg viewBox="0 0 320 200" className="el-diagram__svg" role="img" aria-label="Circle geometry">
        <circle cx={160} cy={100} r={72} className="el-geom__shape" />
        <circle cx={160} cy={100} r={3} className="el-diagram__dot" />
        <line x1={160} y1={100} x2={232} y2={100} className="el-geom__line" />
        <line x1={102} y1={142} x2={218} y2={142} className="el-geom__line--accent" />
        <text x={152} y={95} textAnchor="end" className="el-diagram__tick">
          O
        </text>
        {spec.aLabel ? (
          <text x={196} y={92} textAnchor="middle" className="el-diagram__label">
            {spec.aLabel}
          </text>
        ) : null}
        {spec.bLabel ? (
          <text x={160} y={158} textAnchor="middle" className="el-diagram__label">
            {spec.bLabel}
          </text>
        ) : null}
      </svg>
    );
  }
  // parallelLines
  return (
    <svg viewBox="0 0 320 200" className="el-diagram__svg" role="img" aria-label="Parallel lines">
      <line x1={35} y1={65} x2={285} y2={65} className="el-geom__line" />
      <line x1={35} y1={135} x2={285} y2={135} className="el-geom__line" />
      <line x1={95} y1={180} x2={225} y2={20} className="el-geom__line--accent" />
      {spec.aLabel ? (
        <text x={200} y={56} className="el-diagram__label">
          {spec.aLabel}
        </text>
      ) : null}
      {spec.bLabel ? (
        <text x={142} y={126} className="el-diagram__label">
          {spec.bLabel}
        </text>
      ) : null}
      {spec.angleLabel ? (
        <text x={122} y={154} className="el-diagram__label">
          {spec.angleLabel}
        </text>
      ) : null}
    </svg>
  );
}

/** Renders structured, interactive, SVG-based diagrams inside lessons (D-136). */
export function DiagramView({
  block,
  locale,
  caption,
}: {
  block: DiagramBlock;
  locale: Locale;
  caption?: ReactNode;
}) {
  return (
    <figure className="el-diagram">
      {block.title ? <div className="el-diagram__head">{block.title}</div> : null}
      <div className="el-diagram__stage">
        {block.spec.kind === "venn2" ? <VennDiagram spec={block.spec} locale={locale} /> : null}
        {block.spec.kind === "coordinate" ? <CoordinateDiagram spec={block.spec} /> : null}
        {block.spec.kind === "flowchart" ? <FlowchartDiagram spec={block.spec} /> : null}
        {block.spec.kind === "barChart" ? <BarChartDiagram spec={block.spec} /> : null}
        {block.spec.kind === "geometry" ? <GeometryDiagram spec={block.spec} /> : null}
      </div>
      {caption ? <figcaption className="el-diagram__caption">{caption}</figcaption> : null}
    </figure>
  );
}
