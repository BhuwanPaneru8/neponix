import type { Curriculum } from "@elearning/contracts";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { api } from "../api/studio.js";
import { ErrorNote } from "./ui.js";

const STORAGE_KEY = "studio.curriculumId";

/** Remembers the chosen curriculum across pages and visits. */
export function useSelectedCurriculum() {
  const [curriculumId, setCurriculumId] = useState<string | null>(() => localStorage.getItem(STORAGE_KEY));
  useEffect(() => {
    if (curriculumId) localStorage.setItem(STORAGE_KEY, curriculumId);
  }, [curriculumId]);
  return [curriculumId, setCurriculumId] as const;
}

/** Program + curriculum selectors. Defaults to the active curriculum of the first program. */
export function CurriculumPicker({
  curriculumId,
  onChange,
}: {
  curriculumId: string | null;
  onChange: (curriculum: Curriculum | null) => void;
}) {
  const programs = useQuery({ queryKey: ["programs"], queryFn: api.programs });
  const [programId, setProgramId] = useState<string | null>(null);
  const activeProgramId = programId ?? programs.data?.[0]?.id ?? null;
  const curricula = useQuery({
    queryKey: ["curricula", activeProgramId],
    queryFn: () => api.curricula(activeProgramId as string),
    enabled: activeProgramId !== null,
  });

  useEffect(() => {
    const list = curricula.data;
    if (!list) return;
    // Report the selected curriculum (with its current status), or fall back to the active one.
    const selected = curriculumId ? list.find((c) => c.id === curriculumId) : undefined;
    onChange(selected ?? list.find((c) => c.status === "active") ?? list[0] ?? null);
  }, [curricula.data, curriculumId, onChange]);

  return (
    <div className="picker">
      <select
        aria-label="Program"
        value={activeProgramId ?? ""}
        onChange={(e) => {
          setProgramId(e.target.value);
          onChange(null);
        }}
      >
        {programs.data?.length === 0 ? <option value="">No programs yet</option> : null}
        {programs.data?.map((p) => (
          <option key={p.id} value={p.id}>
            {p.nameEn} · {p.nameNe}
          </option>
        ))}
      </select>
      <select
        aria-label="Curriculum version"
        value={curriculumId ?? ""}
        onChange={(e) => onChange(curricula.data?.find((c) => c.id === e.target.value) ?? null)}
      >
        {curricula.data?.length === 0 ? <option value="">No curriculum versions yet</option> : null}
        {curricula.data?.map((c) => (
          <option key={c.id} value={c.id}>
            {c.versionLabel} ({c.status})
          </option>
        ))}
      </select>
      <ErrorNote error={programs.error ?? curricula.error} />
    </div>
  );
}
