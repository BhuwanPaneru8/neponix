import { useT } from "./i18n.js";

/** "1.4 MB" or "320 KB", in the learner's numerals (D-076). */
export function useFileSize() {
  const { t } = useT();
  return (bytes: number) =>
    bytes >= 1024 * 1024
      ? t("docSizeMb", { n: Math.round((bytes / (1024 * 1024)) * 10) / 10 })
      : t("docSizeKb", { n: Math.max(1, Math.round(bytes / 1024)) });
}
