import { documentPreviewSrc } from "@elearning/contracts/media-urls";
import { Eye } from "lucide-react";
import { useState } from "react";
import { useT } from "../lib/i18n.js";

/** Data Saver on (Android Chrome's "Lite mode", `Save-Data`): images wait for a tap. */
const saveData = () =>
  typeof navigator !== "undefined" &&
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

/**
 * A file's first page (D-086), so a learner can see the notes before spending data on the whole
 * PDF: about 10–35 KB, against 1–5 MB for the file. Its size is known, so nothing jumps as it
 * loads. With Data Saver on, it waits for a tap.
 */
export function FilePreview({
  assetId,
  width,
  height,
  title,
}: {
  assetId: string;
  width: number;
  height: number;
  title: string;
}) {
  const { t } = useT();
  const [show, setShow] = useState(() => !saveData());
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  const shownHeight = Math.round((320 * height) / width);
  return (
    <figure className="file-preview">
      {show ? (
        <img
          className="file-preview__page"
          src={documentPreviewSrc(assetId, 320)}
          srcSet={`${documentPreviewSrc(assetId, 320)} 320w, ${documentPreviewSrc(assetId, 640)} 640w`}
          sizes="(min-width: 640px) 240px, min(100vw - 32px, 260px)"
          width={320}
          height={shownHeight}
          alt={t("filePreviewAlt", { title })}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <button
          type="button"
          className="file-preview__page file-preview__show"
          style={{ aspectRatio: `${width} / ${height}` }}
          onClick={() => setShow(true)}
        >
          <Eye size={20} aria-hidden />
          {t("filePreviewShow")}
        </button>
      )}
      <figcaption className="file-preview__caption">{t("filePreviewCaption")}</figcaption>
    </figure>
  );
}
