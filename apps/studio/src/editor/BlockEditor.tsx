import {
  type Block,
  blocksToParagraphs,
  imageSrc,
  paragraphsToBlocks,
  parseInlineText,
  serializeInlines,
} from "@elearning/contracts";
import { MathView } from "@elearning/renderer";
import {
  ArrowDown,
  ArrowUp,
  Heading,
  Image as ImageIcon,
  List,
  ListOrdered,
  type LucideIcon,
  MessageSquareQuote,
  Pilcrow,
  Sigma,
  Table,
  Trash2,
} from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "../components/ui.js";
import { ImagePickerDialog } from "./ImagePicker.js";

type EditableType = "paragraph" | "heading" | "math" | "list" | "table" | "callout" | "workedStep";

const ADDABLE: { type: EditableType | "image"; label: string; icon: LucideIcon }[] = [
  { type: "paragraph", label: "Paragraph", icon: Pilcrow },
  { type: "heading", label: "Heading", icon: Heading },
  { type: "math", label: "Maths", icon: Sigma },
  { type: "list", label: "List", icon: List },
  { type: "table", label: "Table", icon: Table },
  { type: "workedStep", label: "Worked step", icon: ListOrdered },
  { type: "callout", label: "Callout", icon: MessageSquareQuote },
  { type: "image", label: "Image", icon: ImageIcon },
];

const TYPE_LABELS: Record<Block["type"], { label: string; icon: LucideIcon }> = {
  paragraph: { label: "Paragraph", icon: Pilcrow },
  heading: { label: "Heading", icon: Heading },
  math: { label: "Maths", icon: Sigma },
  list: { label: "List", icon: List },
  table: { label: "Table", icon: Table },
  workedStep: { label: "Step", icon: ListOrdered },
  callout: { label: "Callout", icon: MessageSquareQuote },
  image: { label: "Image", icon: ImageIcon },
  video: { label: "Video", icon: ImageIcon },
  formulaCard: { label: "Formula card", icon: Sigma },
  diagram: { label: "Diagram", icon: Table },
  quickCheck: { label: "Quick check", icon: MessageSquareQuote },
  explorer: { label: "Interactive lab", icon: Sigma },
};

function emptyBlock(type: EditableType): Block {
  switch (type) {
    case "paragraph":
      return { type, inlines: [] };
    case "heading":
      return { type, level: 2, text: "" };
    case "math":
      return { type, latex: "" };
    case "list":
      return { type, ordered: false, items: [[]] };
    case "table":
      return { type, headers: [[], []], rows: [[[], []]] };
    case "callout":
      return { type, variant: "keyPoint", blocks: [] };
    case "workedStep":
      return { type, n: 1, blocks: [] };
  }
}

/** Worked steps are numbered by their order among the steps. */
function renumber(blocks: Block[]): Block[] {
  let n = 0;
  return blocks.map((b) => (b.type === "workedStep" ? { ...b, n: ++n } : b));
}

let nextId = 0;
const newId = () => `b${++nextId}`;

/**
 * Edits a list of content blocks. Text fields accept inline maths between dollar signs, and a
 * paragraph that is only `$$…$$` is shown as display maths. Video arrives with the video host (ADR-0002).
 */
export function BlockEditor({
  blocks,
  onChange,
  lang,
}: {
  blocks: Block[];
  onChange: (b: Block[]) => void;
  lang: string;
}) {
  // Stable keys so text inputs keep their cursor while blocks are reordered.
  const ids = useRef<string[]>([]);
  if (ids.current.length !== blocks.length) ids.current = blocks.map(() => newId());
  const [picking, setPicking] = useState(false);

  const update = (next: Block[], nextIds: string[]) => {
    ids.current = nextIds;
    onChange(renumber(next));
  };
  const replace = (i: number, block: Block) =>
    update(
      blocks.map((b, j) => (j === i ? block : b)),
      ids.current,
    );
  const move = (i: number, to: number) => {
    const next = [...blocks];
    const nextIds = [...ids.current];
    const [b] = next.splice(i, 1);
    const [id] = nextIds.splice(i, 1);
    if (!b || !id) return;
    next.splice(to, 0, b);
    nextIds.splice(to, 0, id);
    update(next, nextIds);
  };
  const remove = (i: number) =>
    update(
      blocks.filter((_, j) => j !== i),
      ids.current.filter((_, j) => j !== i),
    );
  const append = (block: Block) => update([...blocks, block], [...ids.current, newId()]);

  return (
    <div className="blocks-editor" lang={lang}>
      {blocks.map((block, i) => {
        const meta = TYPE_LABELS[block.type];
        return (
          <div className="block-row" key={ids.current[i]}>
            <div className="block-row__head">
              <span className="block-row__type">
                <meta.icon size={12} aria-hidden />
                {block.type === "workedStep" ? `Step ${block.n}` : meta.label}
              </span>
              <span className="block-row__tools">
                <Button
                  size="sm"
                  variant="ghost"
                  icon={ArrowUp}
                  disabled={i === 0}
                  onClick={() => move(i, i - 1)}
                  aria-label="Move block up"
                />
                <Button
                  size="sm"
                  variant="ghost"
                  icon={ArrowDown}
                  disabled={i === blocks.length - 1}
                  onClick={() => move(i, i + 1)}
                  aria-label="Move block down"
                />
                <Button
                  size="sm"
                  variant="danger-ghost"
                  icon={Trash2}
                  onClick={() => remove(i)}
                  aria-label="Remove block"
                />
              </span>
            </div>
            <BlockInput block={block} onChange={(b) => replace(i, b)} />
          </div>
        );
      })}
      <div className="block-add">
        <span className="block-add__label">Add</span>
        {ADDABLE.map((a) => (
          <Button
            key={a.type}
            size="sm"
            variant="ghost"
            icon={a.icon}
            onClick={() => (a.type === "image" ? setPicking(true) : append(emptyBlock(a.type)))}
          >
            {a.label}
          </Button>
        ))}
      </div>
      <ImagePickerDialog
        open={picking}
        onClose={() => setPicking(false)}
        onInsert={({ asset, alt }) => {
          append({
            type: "image",
            assetId: asset.id,
            alt,
            ...(asset.width ? { width: asset.width } : {}),
            ...(asset.height ? { height: asset.height } : {}),
          });
          setPicking(false);
        }}
      />
    </div>
  );
}

/** A textarea that keeps its own text so parsing never moves the cursor. */
function TextInput({
  initial,
  onText,
  rows = 3,
  placeholder,
  label,
}: {
  initial: string;
  onText: (text: string) => void;
  rows?: number;
  placeholder?: string;
  label: string;
}) {
  const [text, setText] = useState(initial);
  return (
    <textarea
      aria-label={label}
      rows={rows}
      value={text}
      placeholder={placeholder}
      onChange={(e) => {
        setText(e.target.value);
        onText(e.target.value);
      }}
    />
  );
}

const MATH_SNIPPETS: readonly { label: string; snippet: string }[] = [
  { label: "a/b", snippet: "\\frac{a}{b}" },
  { label: "√x", snippet: "\\sqrt{x}" },
  { label: "x²", snippet: "^{2}" },
  { label: "∪", snippet: "\\cup " },
  { label: "∩", snippet: "\\cap " },
  { label: "△", snippet: "\\triangle " },
  { label: "∠", snippet: "\\angle " },
  { label: "°", snippet: "^\\circ" },
  { label: "→", snippet: "\\rightarrow " },
  { label: "π", snippet: "\\pi" },
];

function MathBlockInput({ latex, onChange }: { latex: string; onChange: (latex: string) => void }) {
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const insertSnippet = (snippet: string) => {
    const el = inputRef.current;
    if (!el) {
      onChange(latex + snippet);
      return;
    }
    const start = el.selectionStart ?? latex.length;
    const end = el.selectionEnd ?? start;
    const next = latex.slice(0, start) + snippet + latex.slice(end);
    onChange(next);
    const caret = start + snippet.length;
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(caret, caret);
    });
  };

  return (
    <div className="stack stack--sm">
      <div className="math-snippets" role="toolbar" aria-label="SEE maths snippets">
        {MATH_SNIPPETS.map((item) => (
          <button
            key={item.label}
            type="button"
            className="math-snippet"
            title={item.snippet.trim()}
            onClick={() => insertSnippet(item.snippet)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <textarea
        ref={inputRef}
        aria-label="LaTeX"
        rows={2}
        value={latex}
        placeholder="LaTeX, e.g. a = \frac{v-u}{t}"
        onChange={(e) => onChange(e.target.value)}
      />
      {latex ? (
        <div className="math-preview">
          <MathView latex={latex} display />
        </div>
      ) : null}
    </div>
  );
}

function BlockInput({ block, onChange }: { block: Block; onChange: (b: Block) => void }) {
  switch (block.type) {
    case "paragraph":
      return (
        <TextInput
          label="Paragraph"
          initial={serializeInlines(block.inlines)}
          placeholder="Text. Put maths between dollar signs: $x^2 + y^2$"
          onText={(t) => onChange({ ...block, inlines: parseInlineText(t) })}
        />
      );
    case "heading":
      return (
        <div className="row">
          <select
            aria-label="Heading level"
            value={block.level}
            onChange={(e) => onChange({ ...block, level: e.target.value === "3" ? 3 : 2 })}
          >
            <option value={2}>Heading</option>
            <option value={3}>Subheading</option>
          </select>
          <input
            className="grow"
            aria-label="Heading text"
            value={block.text}
            onChange={(e) => onChange({ ...block, text: e.target.value })}
          />
        </div>
      );
    case "math":
      return <MathBlockInput latex={block.latex} onChange={(latex) => onChange({ ...block, latex })} />;
    case "list":
      return (
        <div className="stack stack--sm">
          <label className="check">
            <input
              type="checkbox"
              checked={block.ordered}
              onChange={(e) => onChange({ ...block, ordered: e.target.checked })}
            />
            Numbered
          </label>
          <TextInput
            label="List items"
            initial={block.items.map(serializeInlines).join("\n")}
            placeholder="One item per line"
            onText={(t) => {
              const items = t.split("\n").map(parseInlineText);
              onChange({ ...block, items: items.length > 0 ? items : [[]] });
            }}
          />
        </div>
      );
    case "callout":
      return (
        <div className="stack stack--sm">
          <select
            aria-label="Callout type"
            value={block.variant}
            onChange={(e) => onChange({ ...block, variant: e.target.value as typeof block.variant })}
          >
            <option value="keyPoint">Key point</option>
            <option value="commonMistake">Common mistake</option>
            <option value="tip">Tip</option>
            <option value="note">Note</option>
            <option value="warning">Watch out</option>
          </select>
          <TextInput
            label="Callout text"
            initial={blocksToParagraphs(block.blocks)}
            placeholder="Paragraphs separated by a blank line"
            onText={(t) => onChange({ ...block, blocks: paragraphsToBlocks(t) })}
          />
        </div>
      );
    case "workedStep":
      return (
        <TextInput
          label={`Step ${block.n}`}
          initial={blocksToParagraphs(block.blocks)}
          placeholder="What to do in this step. Maths between dollar signs; $$…$$ on its own line for display maths."
          onText={(t) => onChange({ ...block, blocks: paragraphsToBlocks(t) })}
        />
      );
    case "image":
      return <ImageBlockInput block={block} onChange={onChange} />;
    case "table":
      return <TableBlockInput block={block} onChange={onChange} />;
    case "video":
      return <p className="subtle">Video block (editing arrives with the video host, ADR-0002).</p>;
    case "formulaCard":
      return (
        <p className="subtle">
          Formula card: <strong>{block.title}</strong> ({block.latex})
        </p>
      );
    case "diagram":
      return (
        <p className="subtle">
          Diagram ({block.spec.kind}){block.title ? `: ${block.title}` : ""}
        </p>
      );
    case "quickCheck":
      return <p className="subtle">Quick check ({block.options.length} options)</p>;
    case "explorer":
      return (
        <p className="subtle">
          Interactive lab ({block.kind}): <strong>{block.title}</strong>
        </p>
      );
  }
}

function TableBlockInput({
  block,
  onChange,
}: {
  block: Extract<Block, { type: "table" }>;
  onChange: (b: Block) => void;
}) {
  const splitCells = (line: string) => line.split("|").map((cell) => parseInlineText(cell.trim()));
  const [headersText, setHeadersText] = useState(() =>
    block.headers.map((h) => serializeInlines(h)).join(" | "),
  );
  const [rowsText, setRowsText] = useState(() =>
    block.rows.map((r) => r.map((c) => serializeInlines(c)).join(" | ")).join("\n"),
  );
  const [captionText, setCaptionText] = useState(() =>
    block.caption ? serializeInlines(block.caption) : "",
  );
  const emit = (h: string, r: string, cap: string) => {
    const headers = splitCells(h);
    const rows = r.split("\n").map((line) => splitCells(line));
    const { caption: _old, ...rest } = block;
    onChange({
      ...rest,
      headers: headers.length > 0 ? headers : [[]],
      rows: rows.length > 0 ? rows : [[[]]],
      ...(cap.trim() ? { caption: parseInlineText(cap.trim()) } : {}),
    });
  };
  return (
    <div className="stack stack--sm">
      <label className="field">
        <span className="field__label">Headers (separate columns with |)</span>
        <input
          value={headersText}
          placeholder="Class | Frequency ($f$)"
          onChange={(e) => {
            setHeadersText(e.target.value);
            emit(e.target.value, rowsText, captionText);
          }}
        />
      </label>
      <label className="field">
        <span className="field__label">Rows (one row per line, columns separated with |)</span>
        <textarea
          rows={4}
          value={rowsText}
          placeholder={"0-10 | 5\n10-20 | 8"}
          onChange={(e) => {
            setRowsText(e.target.value);
            emit(headersText, e.target.value, captionText);
          }}
        />
      </label>
      <label className="field">
        <span className="field__label">Caption (optional)</span>
        <input
          value={captionText}
          onChange={(e) => {
            setCaptionText(e.target.value);
            emit(headersText, rowsText, e.target.value);
          }}
        />
      </label>
    </div>
  );
}

function ImageBlockInput({
  block,
  onChange,
}: {
  block: Extract<Block, { type: "image" }>;
  onChange: (b: Block) => void;
}) {
  // Alt text is required by the contract; keep typing local and only store non-empty text.
  const [alt, setAlt] = useState(block.alt);
  return (
    <div className="image-block">
      <img src={imageSrc(block.assetId, 480)} alt="" width={block.width} height={block.height} />
      <div className="stack stack--sm">
        <label className="field">
          <span className="field__label">Description (alt text)</span>
          <textarea
            rows={2}
            value={alt}
            onChange={(e) => {
              setAlt(e.target.value);
              if (e.target.value.trim()) onChange({ ...block, alt: e.target.value.trim() });
            }}
          />
          {!alt.trim() ? <span className="error">A description is required.</span> : null}
        </label>
        <label className="field">
          <span className="field__label">Caption (optional)</span>
          <input
            defaultValue={block.caption ? serializeInlines(block.caption) : ""}
            onChange={(e) => {
              const { caption: _old, ...rest } = block;
              onChange(e.target.value.trim() ? { ...rest, caption: parseInlineText(e.target.value) } : rest);
            }}
          />
        </label>
      </div>
    </div>
  );
}
