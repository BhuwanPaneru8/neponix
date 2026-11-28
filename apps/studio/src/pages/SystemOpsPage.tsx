import type { NoticeTone } from "@elearning/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Activity, Bell, Megaphone, Plus, RefreshCw, Sparkles, Trash2 } from "lucide-react";
import { useState } from "react";
import { api } from "../api/studio.js";
import { useMe } from "../auth/useMe.js";
import { useConfirm, useToast } from "../components/feedback.js";
import {
  Alert,
  Button,
  Card,
  Empty,
  ErrorNote,
  Field,
  Loading,
  PageHeader,
  TimeAgo,
} from "../components/ui.js";
import { can } from "../lib/permissions.js";

function formatUptime(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m ${Math.round(sec % 60)}s`;
}

export function SystemOpsPage() {
  const me = useMe();
  const queryClient = useQueryClient();
  const toast = useToast();
  const confirm = useConfirm();

  const [titleNe, setTitleNe] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [bodyNe, setBodyNe] = useState("");
  const [bodyEn, setBodyEn] = useState("");
  const [tone, setTone] = useState<NoticeTone>("info");

  const metricsQuery = useQuery({
    queryKey: ["ops-metrics"],
    queryFn: api.opsMetrics,
    enabled: can.viewSystemOps(me),
    refetchInterval: 30_000,
  });

  const noticesQuery = useQuery({
    queryKey: ["ops-notices"],
    queryFn: api.opsNotices,
    enabled: can.manageNotices(me),
  });

  const sweepMutation = useMutation({
    mutationFn: api.opsMaintenanceSweep,
    onSuccess: (res) => {
      toast(
        `Sweep done in ${res.durationMs.toFixed(0)}ms: purged ${res.sessions} expired sessions, ${res.idempotencyKeys} idempotency keys`,
      );
    },
  });

  const createNoticeMutation = useMutation({
    mutationFn: () =>
      api.createNotice({
        titleNe: titleNe.trim(),
        titleEn: titleEn.trim(),
        bodyNe: bodyNe.trim(),
        bodyEn: bodyEn.trim(),
        tone,
        active: true,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ops-notices"] });
      setTitleNe("");
      setTitleEn("");
      setBodyNe("");
      setBodyEn("");
      setTone("info");
      toast("Published platform announcement");
    },
  });

  const toggleNoticeMutation = useMutation({
    mutationFn: ({ id, active }: { id: string; active: boolean }) => api.updateNotice(id, { active }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ops-notices"] });
      toast("Notice visibility updated");
    },
  });

  const deleteNoticeMutation = useMutation({
    mutationFn: (id: string) => api.deleteNotice(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ops-notices"] });
      toast("Notice removed");
    },
  });

  if (!can.viewSystemOps(me)) {
    return (
      <div className="page">
        <PageHeader
          title="System & Operations"
          subtitle="Restricted to Super Admin, Admin, and Support accounts."
        />
        <Alert tone="warning" title="Access denied">
          Runtime telemetry and maintenance controls require Admin, Super Admin, or Support permission.
        </Alert>
      </div>
    );
  }

  const m = metricsQuery.data;

  return (
    <div className="page">
      <PageHeader
        title="System & Operations"
        subtitle="Live API latency, memory footprint, TTL maintenance cleanup, and platform-wide bilingual announcements."
        actions={
          <div className="row">
            <Button icon={RefreshCw} onClick={() => metricsQuery.refetch()} loading={metricsQuery.isFetching}>
              Refresh metrics
            </Button>
            <Button
              variant="primary"
              icon={Sparkles}
              loading={sweepMutation.isPending}
              onClick={() => sweepMutation.mutate()}
            >
              Run TTL cleanup
            </Button>
          </div>
        }
      />

      <ErrorNote
        error={
          metricsQuery.error ||
          noticesQuery.error ||
          sweepMutation.error ||
          createNoticeMutation.error ||
          toggleNoticeMutation.error ||
          deleteNoticeMutation.error
        }
      />

      {sweepMutation.data ? (
        <div style={{ marginBottom: "var(--space-5)" }}>
          <Alert tone="success" title="Maintenance sweep completed">
            Removed {sweepMutation.data.sessions} expired sessions, {sweepMutation.data.verifications}{" "}
            verifications, {sweepMutation.data.rateLimitBuckets} rate-limit buckets, and{" "}
            {sweepMutation.data.idempotencyKeys} expired idempotency keys in{" "}
            {sweepMutation.data.durationMs.toFixed(1)} ms.
          </Alert>
        </div>
      ) : null}

      {metricsQuery.isPending ? (
        <Loading />
      ) : m ? (
        <div className="grid-4" style={{ marginBottom: "var(--space-6)" }}>
          <div className="card stat">
            <span className="stat__label">
              <span className="stat__icon tone-green">
                <Activity size={16} aria-hidden />
              </span>
              API Uptime
            </span>
            <span className="stat__value">{formatUptime(m.uptimeSec)}</span>
            <span className="stat__hint">{m.inFlight} request(s) in flight</span>
          </div>
          <div className="card stat">
            <span className="stat__label">Total Requests</span>
            <span className="stat__value">{m.totalRequests}</span>
            <span className="stat__hint">
              2xx: {m.statusClasses["2xx"]} · 4xx: {m.statusClasses["4xx"]} · 5xx: {m.statusClasses["5xx"]}
            </span>
          </div>
          <div className="card stat">
            <span className="stat__label">Latency p95</span>
            <span className="stat__value">{m.latencyMs.p95.toFixed(1)}ms</span>
            <span className="stat__hint">
              p50: {m.latencyMs.p50.toFixed(1)}ms · slow: {m.slowRequests}
            </span>
          </div>
          <div className="card stat">
            <span className="stat__label">Node Memory</span>
            <span className="stat__value">{m.memoryMb.rss.toFixed(0)} MB</span>
            <span className="stat__hint">Heap used: {m.memoryMb.heapUsed.toFixed(0)} MB</span>
          </div>
        </div>
      ) : null}

      {can.manageNotices(me) ? (
        <div className="stack">
          <Card
            title="Publish company / exam announcement"
            description="Create bilingual (NE / EN) notices for exam schedules, mock series launches, and maintenance windows."
            footer={
              <Button
                variant="primary"
                icon={Megaphone}
                loading={createNoticeMutation.isPending}
                disabled={!titleNe.trim() || !titleEn.trim() || !bodyNe.trim() || !bodyEn.trim()}
                onClick={() => createNoticeMutation.mutate()}
              >
                Publish announcement
              </Button>
            }
          >
            <div className="stack">
              <div className="row row--wrap">
                <Field label="Title (Nepali)">
                  <input
                    lang="ne"
                    value={titleNe}
                    onChange={(e) => setTitleNe(e.target.value)}
                    placeholder="उदा. एसईई नमुना परीक्षा श्रृंखला खुला"
                  />
                </Field>
                <Field label="Title (English)">
                  <input
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    placeholder="e.g. SEE Practice Mock Series Live"
                  />
                </Field>
                <Field label="Severity / Tone" inline>
                  <select value={tone} onChange={(e) => setTone(e.target.value as NoticeTone)}>
                    <option value="info">Info</option>
                    <option value="success">Success</option>
                    <option value="warning">Warning</option>
                  </select>
                </Field>
              </div>
              <div className="row row--wrap">
                <Field label="Message (Nepali)">
                  <textarea
                    lang="ne"
                    rows={2}
                    value={bodyNe}
                    onChange={(e) => setBodyNe(e.target.value)}
                    placeholder="विद्यार्थीहरूका लागि नेपाली सन्देश..."
                  />
                </Field>
                <Field label="Message (English)">
                  <textarea
                    rows={2}
                    value={bodyEn}
                    onChange={(e) => setBodyEn(e.target.value)}
                    placeholder="Clear English announcement text..."
                  />
                </Field>
              </div>
            </div>
          </Card>

          <Card
            title="Platform announcements"
            description="Manage active and archived notices."
            actions={
              <span className="subtle">
                <Bell size={14} style={{ verticalAlign: "text-bottom" }} aria-hidden />{" "}
                {noticesQuery.data?.length ?? 0} total
              </span>
            }
          >
            {noticesQuery.isPending ? (
              <Loading />
            ) : !noticesQuery.data || noticesQuery.data.length === 0 ? (
              <Empty>No platform notices yet. Publish one above.</Empty>
            ) : (
              <div className="stack">
                {noticesQuery.data.map((n) => (
                  <div
                    key={n.id}
                    className="row row--wrap"
                    style={{
                      justifyContent: "space-between",
                      paddingBottom: "var(--space-3)",
                      borderBottom: "1px solid var(--color-border)",
                    }}
                  >
                    <div className="grow">
                      <div className="row" style={{ gap: "8px" }}>
                        <strong>{n.titleEn}</strong>
                        <span
                          className={`badge badge--${n.tone === "warning" ? "amber" : n.tone === "success" ? "green" : "blue"}`}
                        >
                          {n.tone}
                        </span>
                        <span className={`badge badge--dot badge--${n.active ? "green" : "gray"}`}>
                          {n.active ? "Active" : "Paused"}
                        </span>
                      </div>
                      <div className="subtle" lang="ne">
                        {n.titleNe} — {n.bodyNe}
                      </div>
                      <div className="subtle">
                        {n.bodyEn} · updated <TimeAgo iso={n.updatedAt} />
                      </div>
                    </div>
                    <div className="row">
                      <Button
                        size="sm"
                        {...(n.active ? {} : { icon: Plus })}
                        onClick={() => toggleNoticeMutation.mutate({ id: n.id, active: !n.active })}
                      >
                        {n.active ? "Pause" : "Activate"}
                      </Button>
                      <Button
                        size="sm"
                        variant="danger-ghost"
                        icon={Trash2}
                        aria-label={`Delete ${n.titleEn}`}
                        onClick={async () => {
                          const ok = await confirm({
                            title: "Delete notice?",
                            message: `"${n.titleEn}" will be permanently removed.`,
                            confirmLabel: "Delete",
                            danger: true,
                          });
                          if (ok) deleteNoticeMutation.mutate(n.id);
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      ) : null}
    </div>
  );
}
