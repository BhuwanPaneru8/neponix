import { useMutation, useQuery } from "@tanstack/react-query";
import { BarChart3, Download } from "lucide-react";
import { useState } from "react";
import { api } from "../api/studio.js";
import {
  Button,
  Card,
  EmptyState,
  ErrorNote,
  Field,
  Loading,
  PageHeader,
  Segmented,
} from "../components/ui.js";

/** Today's date in Nepal (UTC+05:45), as YYYY-MM-DD. */
const nepalToday = () => new Date(Date.now() + 345 * 60_000).toISOString().slice(0, 10);

function monthRange(offset: number): { from: string; to: string } {
  const [y, m] = nepalToday().split("-").map(Number) as [number, number];
  const first = new Date(Date.UTC(y, m - 1 + offset, 1));
  const last = new Date(Date.UTC(y, m + offset, 0));
  return { from: first.toISOString().slice(0, 10), to: last.toISOString().slice(0, 10) };
}

type Preset = "this" | "last" | "custom";

/** Contributor records for payment (C-08): approved units and reviews per person per period. */
export function ReportsPage() {
  const [preset, setPreset] = useState<Preset>("this");
  const [custom, setCustom] = useState(() => monthRange(0));
  const range = preset === "this" ? monthRange(0) : preset === "last" ? monthRange(-1) : custom;
  const valid = range.from <= range.to;

  const report = useQuery({
    queryKey: ["contributions", range.from, range.to],
    queryFn: () => api.contributions(range.from, range.to),
    enabled: valid,
  });
  const exportCsv = useMutation({
    mutationFn: (view: "summary" | "lines") => api.downloadContributions(range.from, range.to, view),
  });
  const totals = report.data?.contributors.reduce(
    (t, c) => ({
      units: t.units + c.approvedUnits,
      reviews: t.reviews + c.reviewsApproved + c.reviewsChangesRequested,
    }),
    { units: 0, reviews: 0 },
  );

  return (
    <div className="page">
      <PageHeader
        title="Contributions"
        subtitle="Approved units and reviews per person, for paying authors and reviewers. Days are counted in Nepal time. Every view and export is recorded in the audit log."
        actions={
          <>
            <Button
              icon={Download}
              loading={exportCsv.isPending && exportCsv.variables === "summary"}
              disabled={!valid}
              onClick={() => exportCsv.mutate("summary")}
            >
              Summary CSV
            </Button>
            <Button
              icon={Download}
              loading={exportCsv.isPending && exportCsv.variables === "lines"}
              disabled={!valid}
              onClick={() => exportCsv.mutate("lines")}
            >
              Detailed CSV
            </Button>
          </>
        }
      />
      <div className="toolbar">
        <Segmented
          label="Period"
          value={preset}
          onChange={setPreset}
          options={[
            { value: "this", label: "This month" },
            { value: "last", label: "Last month" },
            { value: "custom", label: "Custom" },
          ]}
        />
        {preset === "custom" ? (
          <>
            <Field label="From" inline>
              <input
                type="date"
                value={custom.from}
                max={custom.to}
                onChange={(e) => setCustom({ ...custom, from: e.target.value })}
              />
            </Field>
            <Field label="To" inline>
              <input
                type="date"
                value={custom.to}
                min={custom.from}
                onChange={(e) => setCustom({ ...custom, to: e.target.value })}
              />
            </Field>
          </>
        ) : (
          <span className="subtle">
            {range.from} to {range.to}
          </span>
        )}
      </div>
      <ErrorNote error={report.error ?? exportCsv.error} />
      {report.isPending && valid ? <Loading rows={5} /> : null}
      {report.data && report.data.contributors.length === 0 ? (
        <EmptyState icon={BarChart3} title="No reviews in this period">
          Approved units appear here once reviewers approve work.
        </EmptyState>
      ) : null}
      {report.data && report.data.contributors.length > 0 ? (
        <Card
          title={`${totals?.units ?? 0} approved units · ${totals?.reviews ?? 0} reviews`}
          description="An approved unit is a version someone wrote that a reviewer approved in this period. Corrections are counted separately."
          bodyClassName=""
        >
          <div style={{ overflowX: "auto" }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Person</th>
                  <th className="num">Approved units</th>
                  <th className="num">New</th>
                  <th className="num">Corrections</th>
                  <th className="num">Questions</th>
                  <th className="num">Lessons</th>
                  <th className="num">Notes</th>
                  <th className="num">Reviews approved</th>
                  <th className="num">Changes requested</th>
                </tr>
              </thead>
              <tbody>
                {report.data.contributors.map((c) => (
                  <tr key={c.userId}>
                    <td>
                      <div style={{ fontWeight: 500 }}>{c.name}</div>
                      <div className="subtle">{c.email}</div>
                    </td>
                    <td className="num">
                      <strong>{c.approvedUnits}</strong>
                    </td>
                    <td className="num">{c.approvedNew}</td>
                    <td className="num">{c.approvedCorrections}</td>
                    <td className="num">{c.approvedQuestions}</td>
                    <td className="num">{c.approvedLessons}</td>
                    <td className="num">{c.approvedNotes}</td>
                    <td className="num">{c.reviewsApproved}</td>
                    <td className="num">{c.reviewsChangesRequested}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : null}
    </div>
  );
}
