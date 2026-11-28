import { useQuery } from "@tanstack/react-query";
import { GraduationCap, Search } from "lucide-react";
import { useState } from "react";
import { api } from "../api/studio.js";
import { useMe } from "../auth/useMe.js";
import { Alert, EmptyState, ErrorNote, Loading, PageHeader, TimeAgo } from "../components/ui.js";
import { can } from "../lib/permissions.js";

const GRADES = [10, 11, 12];

export function LearnersPage() {
  const me = useMe();
  const [q, setQ] = useState("");
  const [grade, setGrade] = useState<string>("all");

  const learnersQuery = useQuery({
    queryKey: ["admin-learners", q, grade],
    queryFn: () =>
      api.learners({
        ...(q.trim() ? { q: q.trim() } : {}),
        ...(grade !== "all" ? { grade: Number(grade) } : {}),
        limit: 100,
      }),
    enabled: can.viewLearners(me),
  });

  if (!can.viewLearners(me)) {
    return (
      <div className="page">
        <PageHeader
          title="Learners Directory"
          subtitle="Restricted to Super Admin, Admin, Teacher, and Support roles."
        />
        <Alert tone="warning" title="Access denied">
          Your role cannot view student accounts or practice metrics.
        </Alert>
      </div>
    );
  }

  const data = learnersQuery.data;
  const learners = data?.items ?? [];

  return (
    <div className="page">
      <PageHeader
        title="Learners Directory"
        subtitle="Monitor student registrations, grade levels, parental consent compliance (under 16), and synced practice performance."
        actions={data ? <span className="badge badge--blue">{data.total} learners</span> : null}
      />

      <ErrorNote error={learnersQuery.error} />

      <div className="toolbar">
        <div className="search">
          <Search size={16} aria-hidden />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by student name, email, or school"
            aria-label="Search learners"
          />
        </div>
        <select value={grade} onChange={(e) => setGrade(e.target.value)} aria-label="Filter by grade">
          <option value="all">All grades</option>
          {GRADES.map((g) => (
            <option key={g} value={String(g)}>
              {g === 10 ? "SEE Grade 10" : `NEB Class ${g}`}
            </option>
          ))}
        </select>
      </div>

      {learnersQuery.isPending ? (
        <Loading />
      ) : learners.length === 0 ? (
        <EmptyState icon={GraduationCap} title="No registered learners match">
          Guest learners stay local on their devices until they create an account on Student PWA.
        </EmptyState>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Program & School</th>
                <th>Consent (Under 16)</th>
                <th className="num">Sessions</th>
                <th className="num">Responses</th>
                <th className="num">Accuracy</th>
                <th>Last active</th>
              </tr>
            </thead>
            <tbody>
              {learners.map((l) => (
                <tr key={l.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{l.name || "Unnamed learner"}</div>
                    <div className="subtle">{l.email}</div>
                  </td>
                  <td>
                    <div>
                      {l.grade ? (l.grade === 10 ? "SEE Grade 10" : `NEB Class ${l.grade}`) : "Unassigned"}
                    </div>
                    <div className="subtle">
                      {l.schoolName ? l.schoolName : "No school set"} · {l.preferredLocale.toUpperCase()}
                    </div>
                  </td>
                  <td>
                    {!l.requiresParentalConsent ? (
                      <span className="badge badge--green">Standard (16+ / unset)</span>
                    ) : l.hasParentalConsent ? (
                      <span className="badge badge--dot badge--green">Guardian verified</span>
                    ) : (
                      <span className="badge badge--dot badge--amber">Guardian pending</span>
                    )}
                  </td>
                  <td className="num">{l.sessionCount}</td>
                  <td className="num">{l.responsesCount}</td>
                  <td className="num">{l.accuracyPct !== null ? `${l.accuracyPct}%` : "–"}</td>
                  <td className="subtle">
                    {l.lastActiveAt ? <TimeAgo iso={l.lastActiveAt} /> : "No activity yet"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
