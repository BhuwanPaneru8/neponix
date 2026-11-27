import type { FastifyInstance } from "fastify";
import sharp from "sharp";
import { beforeEach, describe, expect, it } from "vitest";
import { buildTestApp } from "./support/app.js";
import { createUser, testDatabaseUrl, useTestDatabase } from "./support/db.js";

/** A real JPEG with EXIF data (including a GPS-like comment) and a 90° orientation. */
async function photo(width: number, height: number): Promise<Buffer> {
  return sharp({ create: { width, height, channels: 3, background: { r: 200, g: 40, b: 60 } } })
    .jpeg()
    .withMetadata({ orientation: 6 })
    .withExifMerge({ IFD0: { ImageDescription: "GPS 27.7172 85.3240" } })
    .toBuffer();
}

describe.skipIf(!testDatabaseUrl)("media upload and delivery (C-09)", () => {
  const ctx = useTestDatabase();
  let app: FastifyInstance;

  beforeEach(async () => {
    const [author, reviewer] = await Promise.all([
      createUser(ctx.db, "Author"),
      createUser(ctx.db, "Reviewer"),
    ]);
    app = await buildTestApp(ctx.db, {
      author: { id: author, roles: ["author"] },
      reviewer: { id: reviewer, roles: ["reviewer"] },
    });
  });

  const upload = (user: string | null, body: Buffer, type = "image/jpeg") =>
    app.inject({
      method: "POST",
      url: "/v1/studio/media/images",
      headers: { "content-type": type, ...(user ? { "x-test-user": user } : {}) },
      payload: body,
    });

  it("processes an upload into upright WebP renditions without metadata, served with long caching", async () => {
    const res = await upload("author", await photo(2000, 1000));
    expect(res.statusCode).toBe(201);
    const asset = res.json();
    // Orientation 6 rotates the 2000×1000 photo to portrait.
    expect(asset).toMatchObject({ kind: "image", status: "ready", width: 1000, height: 2000 });

    const small = await app.inject({ method: "GET", url: `/v1/media/images/${asset.id}/480.webp` });
    expect(small.statusCode).toBe(200);
    expect(small.headers["content-type"]).toBe("image/webp");
    expect(small.headers["cache-control"]).toBe("public, max-age=31536000, immutable");
    expect(small.headers["cross-origin-resource-policy"]).toBe("cross-origin");
    const meta = await sharp(small.rawPayload).metadata();
    expect(meta).toMatchObject({ format: "webp", width: 480, height: 960 });
    expect(meta.exif).toBeUndefined();

    // Never upscaled: the 1440 rendition of a 1000px-wide image is 1000px wide.
    const large = await app.inject({ method: "GET", url: `/v1/media/images/${asset.id}/1440.webp` });
    expect((await sharp(large.rawPayload).metadata()).width).toBe(1000);

    const listed = (
      await app.inject({
        method: "GET",
        url: "/v1/studio/media/images",
        headers: { "x-test-user": "author" },
      })
    ).json();
    expect(listed.items.map((i: { id: string }) => i.id)).toEqual([asset.id]);
  });

  it("checks the real file type, not the declared one", async () => {
    const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');
    const res = await upload("author", svg, "image/png");
    expect(res.statusCode).toBe(400);
    expect(res.json().code).toBe("invalid_image");
    const gif = await sharp({ create: { width: 4, height: 4, channels: 3, background: "#000" } })
      .gif()
      .toBuffer();
    expect((await upload("author", gif, "image/png")).json().code).toBe("unsupported_image");
  });

  it("refuses other content types, oversized files, reviewers and anonymous uploads", async () => {
    expect((await upload("author", Buffer.from("x"), "image/svg+xml")).statusCode).toBe(415);
    expect((await upload("author", Buffer.alloc(10 * 1024 * 1024 + 1), "image/jpeg")).statusCode).toBe(413);
    expect((await upload("reviewer", await photo(10, 10))).statusCode).toBe(403);
    expect((await upload(null, await photo(10, 10))).statusCode).toBe(401);
  });

  it("returns 404 for unknown images and widths", async () => {
    const id = "0190d6c4-1d1f-7000-8000-000000000001";
    expect((await app.inject({ method: "GET", url: `/v1/media/images/${id}/480.webp` })).statusCode).toBe(
      404,
    );
    expect((await app.inject({ method: "GET", url: `/v1/media/images/${id}/333.webp` })).statusCode).toBe(
      400,
    );
    expect(
      (await app.inject({ method: "GET", url: "/v1/media/images/..%2F..%2Fetc/480.webp" })).statusCode,
    ).toBe(400);
  });
});
