import type { ItemMeta } from "@elearning/contracts";
import { useState } from "react";
import { Field } from "../components/ui.js";

/** Sets an optional field, removing it entirely when empty (contracts use exact optional types). */
function withField<K extends keyof ItemMeta>(
  meta: ItemMeta,
  key: K,
  value: ItemMeta[K] | undefined,
): ItemMeta {
  const next = { ...meta };
  if (value === undefined || value === "" || (Array.isArray(value) && value.length === 0)) delete next[key];
  else next[key] = value;
  return next;
}

export function MetaEditor({
  meta,
  isQuestion,
  onChange,
  titleHint = "Shown in Studio lists",
}: {
  meta: ItemMeta;
  isQuestion: boolean;
  titleHint?: string;
  onChange: (m: ItemMeta) => void;
}) {
  const num = (v: string) => (v === "" ? undefined : Number(v));
  return (
    <div className="row row--wrap">
      <Field label="Title" hint={titleHint}>
        <input
          value={meta.title ?? ""}
          onChange={(e) => onChange(withField(meta, "title", e.target.value))}
        />
      </Field>
      {isQuestion ? (
        <>
          <Field label="Marks">
            <input
              type="number"
              min={1}
              max={50}
              className="input--narrow"
              value={meta.marks ?? ""}
              onChange={(e) => onChange(withField(meta, "marks", num(e.target.value)))}
            />
          </Field>
          <Field label="Difficulty" hint="1 easy – 5 hard">
            <select
              value={meta.difficulty ?? ""}
              onChange={(e) => onChange(withField(meta, "difficulty", num(e.target.value)))}
            >
              <option value="">–</option>
              {[1, 2, 3, 4, 5].map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Past paper" hint="e.g. SEE 2080 Q12">
            <input
              value={meta.pastPaperRef ?? ""}
              onChange={(e) => onChange(withField(meta, "pastPaperRef", e.target.value))}
            />
          </Field>
        </>
      ) : null}
      <Field label="Tags" hint="Comma-separated">
        <TagsInput tags={meta.tags ?? []} onTags={(tags) => onChange(withField(meta, "tags", tags))} />
      </Field>
    </div>
  );
}

/** Keeps the raw text locally so commas and spaces can be typed before a tag is complete. */
function TagsInput({ tags, onTags }: { tags: string[]; onTags: (tags: string[]) => void }) {
  const [text, setText] = useState(() => tags.join(", "));
  return (
    <input
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        onTags(
          e.target.value
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        );
      }}
    />
  );
}
