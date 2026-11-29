import { and, desc, eq, sql } from "drizzle-orm";
import type { Queryable, Tx } from "../../db/client.js";
import { mediaAssets } from "../../db/schema/index.js";
import { firstOrThrow } from "../../lib/db.js";

// Data access for the media module. Only this module reads or writes media_assets.

export interface DocumentFacts {
  bytes: number;
  pages: number;
  format: "pdf";
  /** Hex SHA-256 of the file, so the same file is never stored twice (D-077). */
  sha256: string;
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

  listImages: (t: Queryable, limit: number, kind: "image" | "document" = "image") =>
    t
      .select(columns)
      .from(mediaAssets)
      .where(and(eq(mediaAssets.kind, kind), eq(mediaAssets.status, "ready")))
      .orderBy(desc(mediaAssets.createdAt))
      .limit(limit),
};
