import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import type { Queryable, Tx } from "../../db/client.js";
import { mediaAssets } from "../../db/schema/index.js";
import { firstOrThrow } from "../../lib/db.js";
import type { DocumentReading } from "./document-preview.js";

// Data access for the media module. Only this module reads or writes media_assets.

export interface DocumentFacts {
  bytes: number;
  pages: number;
  format: "pdf";
  /** Hex SHA-256 of the file, so the same file is never stored twice (D-077). */
  sha256: string;
  /** First-page preview and text (D-086); absent on files stored before it, until read. */
  reading?: DocumentReading;
}

export interface ImageRenditions {
  width: number;
  height: number;
  bytes: number;
  format: "webp";
  widths: number[];
}

const columns = {
  id: mediaAssets.id,
  kind: mediaAssets.kind,
  status: mediaAssets.status,
  renditions: mediaAssets.renditions,
  createdBy: mediaAssets.createdBy,
  createdAt: mediaAssets.createdAt,
};

export type MediaRow = Omit<
  typeof mediaAssets.$inferSelect,
  "provider" | "providerRef" | "durationSec" | "updatedAt"
>;

export const mediaRepo = {
  async insert(
    t: Tx,
    values:
      | { id: string; provider: string; kind: "image"; renditions: ImageRenditions; createdBy: string }
      | { id: string; provider: string; kind: "document"; renditions: DocumentFacts; createdBy: string },
  ): Promise<MediaRow> {
    return firstOrThrow(
      await t
        .insert(mediaAssets)
        .values({ ...values, providerRef: values.id, status: "ready", renditions: { ...values.renditions } })
        .returning(columns),
    );
  },

  async get(t: Queryable, id: string): Promise<MediaRow | undefined> {
    const [row] = await t.select(columns).from(mediaAssets).where(eq(mediaAssets.id, id));
    return row;
  },

  async documentBySha(t: Queryable, sha256: string): Promise<MediaRow | undefined> {
    const [row] = await t
      .select(columns)
      .from(mediaAssets)
      .where(and(eq(mediaAssets.kind, "document"), sql`${mediaAssets.renditions}->>'sha256' = ${sha256}`))
      .limit(1);
    return row;
  },

  /** Saves what was read from a stored document (D-086), keeping its other facts. */
  async setReading(t: Queryable, id: string, reading: DocumentReading): Promise<void> {
    await t
      .update(mediaAssets)
      .set({
        renditions: sql`${mediaAssets.renditions} || jsonb_build_object('reading', ${JSON.stringify(reading)}::jsonb)`,
        updatedAt: new Date(),
      })
      .where(and(eq(mediaAssets.id, id), eq(mediaAssets.kind, "document")));
  },

  /** Ready documents not yet read at `version`, oldest first, for the backfill (D-086). */
  documentsToRead: (t: Queryable, version: number, limit: number) =>
    t
      .select({ id: mediaAssets.id })
      .from(mediaAssets)
      .where(
        and(
          eq(mediaAssets.kind, "document"),
          eq(mediaAssets.status, "ready"),
          sql`coalesce((${mediaAssets.renditions}->'reading'->>'version')::int, 0) < ${version}`,
        ),
      )
      .orderBy(asc(mediaAssets.createdAt))
      .limit(limit),

  /** The stored readings of the given documents. */
  readings: (t: Queryable, ids: readonly string[]) =>
    ids.length === 0
      ? Promise.resolve([])
      : t
          .select({
            id: mediaAssets.id,
            reading: sql<DocumentReading | null>`${mediaAssets.renditions}->'reading'`,
          })
          .from(mediaAssets)
          .where(and(inArray(mediaAssets.id, [...ids]), eq(mediaAssets.kind, "document"))),

  listImages: (t: Queryable, limit: number, kind: "image" | "document" = "image") =>
    t
      .select(columns)
      .from(mediaAssets)
      .where(and(eq(mediaAssets.kind, kind), eq(mediaAssets.status, "ready")))
      .orderBy(desc(mediaAssets.createdAt))
      .limit(limit),
};
