import type { Block, Inline, Locale } from "@elearning/contracts";
import { imageSrc, imageSrcSet } from "@elearning/contracts/media-urls";
import { Fragment, type ReactNode } from "react";
import { MathView } from "./math.js";

export interface RenderOptions {
  /** Origin of the API serving media, when it differs from the page (e.g. the Android app). */
  mediaBaseUrl?: string;
}

function renderInline(inline: Inline, key: number): ReactNode {
  if (inline.t === "math") return <MathView key={key} latex={inline.v} />;
  let node: ReactNode = inline.v;
  for (const mark of inline.marks ?? []) {
    node = mark === "bold" ? <strong>{node}</strong> : mark === "italic" ? <em>{node}</em> : <u>{node}</u>;
  }
  return <Fragment key={key}>{node}</Fragment>;
}

export function InlinesView({ inlines }: { inlines: readonly Inline[] }) {
  return <>{inlines.map(renderInline)}</>;
}

/** Step numbers follow the content language: ३ in Nepali content, 3 in English. */
const localDigits = (n: number, locale: Locale) =>
  locale === "ne" ? String(n).replace(/\d/g, (d) => String.fromCharCode(0x0966 + Number(d))) : String(n);

const CALLOUT_LABELS: Record<string, { ne: string; en: string }> = {
  note: { ne: "टिप्पणी", en: "Note" },
  tip: { ne: "सुझाव", en: "Tip" },
  commonMistake: { ne: "सामान्य गल्ती", en: "Common mistake" },
  keyPoint: { ne: "मुख्य कुरा", en: "Key point" },
  warning: { ne: "ध्यान दिनुहोस्", en: "Watch out" },
};

function BlockView({ block, locale, options }: { block: Block; locale: Locale; options: RenderOptions }) {
  switch (block.type) {
    case "heading":
      return block.level === 2 ? (
        <h2 className="el-h2">{block.text}</h2>
      ) : (
        <h3 className="el-h3">{block.text}</h3>
      );
    case "paragraph":
      return (
        <p className="el-p">
          <InlinesView inlines={block.inlines} />
        </p>
      );
    case "math":
      return <MathView latex={block.latex} display />;
    case "list": {
      const items = block.items.map((item, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: list items have no identity beyond their order.
        <li key={i}>
          <InlinesView inlines={item} />
        </li>
      ));
      return block.ordered ? <ol className="el-list">{items}</ol> : <ul className="el-list">{items}</ul>;
    }
    case "image": {
      const base = options.mediaBaseUrl ?? "";
      const srcSet = imageSrcSet(block.assetId, block.width)
        .split(", ")
        .map((candidate) => base + candidate)
        .join(", ");
      return (
        <figure className="el-figure">
          {/* Width and height reserve the space, so text does not jump while a slow network loads it. */}
          <img
            src={base + imageSrc(block.assetId, 960)}
            srcSet={srcSet}
            sizes="(max-width: 720px) 100vw, 720px"
            width={block.width}
            height={block.height}
            alt={block.alt}
            loading="lazy"
            decoding="async"
          />
          {block.caption ? (
            <figcaption>
              <InlinesView inlines={block.caption} />
            </figcaption>
          ) : null}
        </figure>
      );
    }
    case "video":
      return <div className="el-media-placeholder">▶ {block.title}</div>;
    case "callout":
      return (
        <aside className={`el-callout el-callout--${block.variant}`}>
          <div className="el-callout__label">{CALLOUT_LABELS[block.variant]?.[locale] ?? block.variant}</div>
          <BlocksView blocks={block.blocks} locale={locale} options={options} />
        </aside>
      );
    case "workedStep":
      return (
        <div className="el-step">
          <div className="el-step__n">{localDigits(block.n, locale)}</div>
          <div className="el-step__body">
            <BlocksView blocks={block.blocks} locale={locale} options={options} />
          </div>
        </div>
      );
  }
}

/** Renders a block list. Used by the student app, the Studio preview and offline packs (D-031). */
export function BlocksView({
  blocks,
  locale,
  options = {},
}: {
  blocks: readonly Block[];
  locale: Locale;
  options?: RenderOptions;
}) {
  return (
    <div className="el-blocks" lang={locale}>
      {blocks.map((block, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: blocks are rendered in order and never reordered in place.
        <BlockView key={i} block={block} locale={locale} options={options} />
      ))}
    </div>
  );
}
