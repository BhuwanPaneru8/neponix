import { loadConfig } from "../config/env.js";
import { createDatabase } from "../db/client.js";
import { createMediaService } from "../modules/media/service.js";
import { createLocalStorage } from "../modules/media/storage.js";

/**
 * Draws first-page previews and reads the text of documents stored before D-086, or read by an
 * older version of the reader. Safe to run again: files already read are skipped. New uploads are
 * read as they arrive, so this is needed once after deploying D-086 (and after a reader change).
 *
 *   npm run documents:read -w apps/api              (development)
 *   docker compose exec api node dist/scripts/read-documents.js   (server)
 */
const config = loadConfig();
const db = createDatabase(config.DATABASE_URL);
const media = createMediaService(db, createLocalStorage(config.MEDIA_DIR));

try {
  let read = 0;
  let previews = 0;
  const missing = new Set<string>();
  for (;;) {
    const batch = await media.readStoredDocuments(25);
    read += batch.read;
    previews += batch.previews;
    for (const id of batch.missing) missing.add(id);
    if (batch.read === 0) break;
    console.log(`read ${read} so far…`);
  }
  console.log(`done: ${read} files read, ${previews} with a preview, ${read - previews} without one.`);
  if (missing.size > 0) {
    console.warn(`${missing.size} files have no stored PDF and were skipped: ${[...missing].join(", ")}`);
  }
} finally {
  await db.close();
}
