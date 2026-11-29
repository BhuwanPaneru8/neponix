import { readFile, stat } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { DocumentLanguage, DocumentType, MAX_DOCUMENT_BYTES } from "@elearning/contracts";
import type { AuthUser } from "../../lib/auth.js";
import type { AcademicsService } from "../../modules/academics/service.js";
import type { ContentService } from "../../modules/content/service.js";
import type { MediaService } from "../../modules/media/service.js";

/**
 * Imports the "ready" rows of a reviewed plan as draft document items, each placed in the syllabus
 * (D-077). Nothing is published: every file still goes through two-person review in Studio.
 * Running it again skips files already imported (same bytes, same item).
 */

export interface ImportRow {
  /** Spreadsheet row number, for messages. */
  row: number;
  values: Record<string, string>;
}

export type ImportOutcome = "imported" | "would_import" | "skipped" | "error";

export interface ImportResult {
  row: number;
  file: string;
  outcome: ImportOutcome;
  itemId: string;
  message: string;
}

export interface ImportDeps {
  academics: Pick<AcademicsService, "catalog" | "resolveNodeCodes">;
  content: Pick<ContentService, "createItem" | "place" | "submit" | "itemsWithDocument">;
  media: Pick<MediaService, "uploadDocument">;
}

export interface ImportOptions {
  /** Folder the plan's file paths are relative to. */
  root: string;
  /** Without this, nothing is written: each row is only checked. */
  apply: boolean;
  /** Also submit each new draft for review. */
  submit: boolean;
}

export async function importDocuments(
  deps: ImportDeps,
  actor: AuthUser,
  rows: readonly ImportRow[],
  options: ImportOptions,
): Promise<ImportResult[]> {
  const root = resolve(options.root);
  const programs = new Map((await deps.academics.catalog()).map((p) => [p.code, p.curriculumId]));
  const results: ImportResult[] = [];

  for (const { row, values } of rows) {
    const file = values.file ?? "";
    const result = (outcome: ImportOutcome, message: string, itemId = ""): void => {
      results.push({ row, file, outcome, itemId, message });
    };
    if ((values.status ?? "") !== "ready") {
      result("skipped", `status is "${values.status ?? ""}", not "ready"`);
      continue;
    }
    try {
      const type = DocumentType.safeParse(values.type);
      const language = DocumentLanguage.safeParse(values.language);
      const title = (values.title ?? "").trim();
      if (!type.success) throw new Error(`unknown type "${values.type}"`);
      if (!language.success) throw new Error(`language must be ne, en or both (got "${values.language}")`);
      if (!title) throw new Error("title is empty");
      if (title.length > 200) throw new Error("title is longer than 200 characters");
      const curriculumId = programs.get(values.program ?? "");
      if (!curriculumId) throw new Error(`unknown program "${values.program}"`);
      const nodeCode = values.node_code ?? "";
      const nodeId = (await deps.academics.resolveNodeCodes(curriculumId, [nodeCode])).get(nodeCode);
      if (!nodeId) throw new Error(`no node "${nodeCode}" in ${values.program}`);

      const path = resolve(root, file);
      // The plan is a spreadsheet anyone can edit: never read outside the chosen folder.
      if (!path.startsWith(root + sep)) throw new Error("the file path leaves the folder");
      const info = await stat(path).catch(() => null);
      if (!info?.isFile()) throw new Error("file not found");
      if (info.size > MAX_DOCUMENT_BYTES) throw new Error("larger than 25 MB; compress it first");
      if (!options.apply) {
        result("would_import", `→ ${values.program} / ${nodeCode} as ${type.data}`);
        continue;
      }

      const asset = await deps.media.uploadDocument(actor, await readFile(path));
      const existing = await deps.content.itemsWithDocument(asset.id);
      if (existing.length > 0) {
        result("skipped", "already imported", existing[0]);
        continue;
      }
      const version = await deps.content.createItem(actor, {
        kind: "document",
        questionType: null,
        body: {
          document: {
            assetId: asset.id,
            type: type.data,
            language: language.data,
            pages: asset.pages ?? 1,
            bytes: asset.bytes ?? info.size,
          },
        },
        answer: null,
        meta: { title },
      });
      await deps.content.place(actor, version.itemId, { nodeId, role: "resource" });
      if (options.submit) await deps.content.submit(actor, version.id);
      result("imported", options.submit ? "draft submitted for review" : "draft", version.itemId);
    } catch (error) {
      result("error", error instanceof Error ? error.message : String(error));
    }
  }
  return results;
}
