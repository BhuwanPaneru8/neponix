import { type AdminStaffRecord, type StaffRole, StaffRole as StaffRoleSchema } from "@elearning/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Check,
  Copy,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  UserMinus,
  Users,
} from "lucide-react";
import { useState } from "react";
import { api } from "../api/studio.js";
import { useMe } from "../auth/useMe.js";
import { useConfirm, useToast } from "../components/feedback.js";
import {
  Alert,
  Button,
  Card,
  EmptyState,
  ErrorNote,
  Field,
  Loading,
  PageHeader,
  TimeAgo,
} from "../components/ui.js";
import { can, ROLE_LABELS, ROLE_TONES } from "../lib/permissions.js";

const ALL_ROLES: StaffRole[] = [...StaffRoleSchema.options];

const ROLE_DESCRIPTIONS: Record<StaffRole, string> = {
  owner:
    "Full company control: manages Admins & Super Admins, staff lifecycle, curriculum, audit trail, notices & ops.",
  academic_admin:
    "Academic & ops manager: approves/publishes content & mocks, edits syllabus, manages Teachers/Authors/Reviewers/Support.",
  teacher:
    "Subject educator: writes/imports lessons & questions, peer-reviews others' work, monitors learner accuracy.",
  reviewer:
    "QA reviewer: reviews submitted items, requests corrections, and triages student mistake reports.",
  author: "Content writer: creates drafts, uploads media, imports spreadsheets, and proposes corrections.",
  support:
    "Learner operations & reliability: triages student reports, views learner progress, and monitors API health.",
};

export function StaffPage() {
  const me = useMe();
  const queryClient = useQueryClient();
  const toast = useToast();
  const confirm = useConfirm();

  const [q, setQ] = useState("");
  const [roleFilter, setRoleFilter] = useState<StaffRole | "all">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "suspended">("all");

  // Create form state
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newRoles, setNewRoles] = useState<StaffRole[]>(["teacher"]);

  // Role edit & one-time credential display
  const [editingRolesId, setEditingRolesId] = useState<string | null>(null);
  const [draftRoles, setDraftRoles] = useState<StaffRole[]>([]);
  const [issuedSecret, setIssuedSecret] = useState<{ label: string; secret: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [suspendTarget, setSuspendTarget] = useState<AdminStaffRecord | null>(null);
  const [suspendReason, setSuspendReason] = useState("");

  const staffQuery = useQuery({
    queryKey: ["admin-staff", q, roleFilter, statusFilter],
    queryFn: () =>
      api.adminStaff({
        ...(q.trim() ? { q: q.trim() } : {}),
        ...(roleFilter !== "all" ? { role: roleFilter } : {}),
        ...(statusFilter !== "all" ? { status: statusFilter } : {}),
      }),
    enabled: can.manageStaff(me),
  });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["admin-staff"] });
    queryClient.invalidateQueries({ queryKey: ["staff"] });
    queryClient.invalidateQueries({ queryKey: ["ops-overview"] });
  };

  const createMutation = useMutation({
    mutationFn: () =>
      api.createStaffAccount({
        name: name.trim(),
        email: email.trim(),
        roles: newRoles,
        ...(password.trim() ? { password: password.trim() } : {}),
      }),
    onSuccess: (res) => {
      invalidate();
      toast(`Created account for ${res.staff.name}`);
      if (res.generatedPassword) {
        setIssuedSecret({
          label: `Temporary password for ${res.staff.email}`,
          secret: res.generatedPassword,
        });
        setCopied(false);
      }
      setName("");
      setEmail("");
      setPassword("");
      setNewRoles(["teacher"]);
      setShowCreate(false);
    },
  });

  const updateRolesMutation = useMutation({
    mutationFn: ({ id, roles }: { id: string; roles: StaffRole[] }) => api.updateStaffRoles(id, roles),
    onSuccess: (updated) => {
      invalidate();
      setEditingRolesId(null);
      toast(`Updated roles for ${updated.name}`);
    },
  });

  const suspendMutation = useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) => api.suspendStaff(id, reason),
    onSuccess: (updated) => {
      invalidate();
      setSuspendTarget(null);
      setSuspendReason("");
      toast(`Suspended ${updated.name} and ended active sessions`);
    },
  });

  const reactivateMutation = useMutation({
    mutationFn: (id: string) => api.reactivateStaff(id),
    onSuccess: (updated) => {
      invalidate();
      toast(`Reactivated ${updated.name}`);
    },
  });

  const resetPasswordMutation = useMutation({
    mutationFn: (member: AdminStaffRecord) => api.resetStaffPassword(member.id, {}),
    onSuccess: (res, member) => {
      invalidate();
      if (res.generatedPassword) {
        setIssuedSecret({
          label: `New password for ${member.email} (${res.revokedSessions} sessions signed out)`,
          secret: res.generatedPassword,
        });
        setCopied(false);
      }
      toast(`Password reset for ${member.name}`);
    },
  });

  const revokeMutation = useMutation({
    mutationFn: (member: AdminStaffRecord) => api.revokeStaffSessions(member.id),
    onSuccess: (res, member) => {
      invalidate();
      toast(`Signed out ${res.revokedSessions} session(s) for ${member.name}`);
    },
  });

  if (!can.manageStaff(me)) {
    return (
      <div className="page">
        <PageHeader title="Staff & Access Control" subtitle="Restricted to Admin and Super Admin accounts." />
        <Alert tone="warning" title="Admin access required">
          Your role does not permit viewing or editing staff credentials and role assignments.
        </Alert>
      </div>
    );
  }

  const canModifyTarget = (member: AdminStaffRecord) => {
    if (can.manageAdmins(me)) return true;
    return !member.roles.some((r) => r === "owner" || r === "academic_admin");
  };

  const toggleRoleIn = (list: StaffRole[], role: StaffRole, setter: (next: StaffRole[]) => void) => {
    if (list.includes(role)) {
      if (list.length === 1) return;
      setter(list.filter((r) => r !== role));
    } else {
      setter([...list, role]);
    }
  };

  const copySecret = async () => {
    if (!issuedSecret) return;
    try {
      await navigator.clipboard.writeText(issuedSecret.secret);
      setCopied(true);
    } catch {
      toast("Select and copy the password manually", "info");
    }
  };

  const staffList = staffQuery.data ?? [];
  const mutationError =
    createMutation.error ||
    updateRolesMutation.error ||
    suspendMutation.error ||
    reactivateMutation.error ||
    resetPasswordMutation.error ||
    revokeMutation.error;

  return (
    <div className="page">
      <PageHeader
        title="Staff & Access Control"
        subtitle="Manage Super Admin, Admin, Teacher, Reviewer, Author, and Support accounts with least-privilege RBAC."
        actions={
          <Button variant="primary" icon={Plus} onClick={() => setShowCreate((v) => !v)}>
            {showCreate ? "Close form" : "Add staff member"}
          </Button>
        }
      />

      {issuedSecret ? (
        <div className="credential-box" role="status" style={{ marginBottom: "var(--space-5)" }}>
          <div className="row" style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
            <div>
              <strong>{issuedSecret.label}</strong>
              <p className="subtle">
                Copy and share securely now. Passwords are encrypted and never shown again.
              </p>
            </div>
            <div className="row">
              <code className="mono credential-box__code">{issuedSecret.secret}</code>
              <Button size="sm" icon={copied ? Check : Copy} onClick={copySecret}>
                {copied ? "Copied" : "Copy"}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setIssuedSecret(null)}>
                Dismiss
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      <ErrorNote error={mutationError ?? staffQuery.error} />

      {showCreate ? (
        <Card
          title="Create staff account"
          description={
            can.manageAdmins(me)
              ? "As Super Admin, you can assign any role including Admin and Super Admin."
              : "Admins can provision Teacher, Reviewer, Author, and Support accounts."
          }
          className="stack"
          footer={
            <>
              <Button variant="ghost" onClick={() => setShowCreate(false)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                icon={Plus}
                loading={createMutation.isPending}
                disabled={!name.trim() || !email.trim() || newRoles.length === 0}
                onClick={() => createMutation.mutate()}
              >
                Create account
              </Button>
            </>
          }
        >
          <div className="row row--wrap">
            <Field label="Full name">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Hari Prasad Adhikari"
              />
            </Field>
            <Field label="Work email">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@school.edu.np"
              />
            </Field>
            <Field label="Password (optional)" hint="Leave blank to auto-generate a 24-character password">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 12 characters or blank"
              />
            </Field>
          </div>
          <div style={{ marginTop: "var(--space-4)" }}>
            <span className="field__label">Assigned roles</span>
            <div className="role-grid" style={{ marginTop: "var(--space-2)" }}>
              {ALL_ROLES.map((role) => {
                const elevated = role === "owner" || role === "academic_admin";
                const locked = elevated && !can.manageAdmins(me);
                return (
                  <label key={role} className="role-card">
                    <span className="row">
                      <input
                        type="checkbox"
                        checked={newRoles.includes(role)}
                        disabled={locked}
                        onChange={() => toggleRoleIn(newRoles, role, setNewRoles)}
                      />
                      <strong>{ROLE_LABELS[role]}</strong>
                      {locked ? <Lock size={13} aria-hidden /> : null}
                    </span>
                    <span className="field__hint">{ROLE_DESCRIPTIONS[role]}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </Card>
      ) : null}

      {suspendTarget ? (
        <Card
          title={`Suspend ${suspendTarget.name}`}
          description="Suspending an account immediately terminates all active sessions and blocks sign-in."
          footer={
            <>
              <Button variant="ghost" onClick={() => setSuspendTarget(null)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                icon={UserMinus}
                loading={suspendMutation.isPending}
                disabled={suspendReason.trim().length < 3}
                onClick={() => suspendMutation.mutate({ id: suspendTarget.id, reason: suspendReason })}
              >
                Confirm suspension
              </Button>
            </>
          }
          className="stack"
        >
          <Field label="Reason for audit log">
            <input
              value={suspendReason}
              onChange={(e) => setSuspendReason(e.target.value)}
              placeholder="e.g. Contract ended / Temporary security hold"
            />
          </Field>
        </Card>
      ) : null}

      <div className="toolbar" style={{ marginTop: showCreate || suspendTarget ? "var(--space-5)" : 0 }}>
        <div className="search">
          <Search size={16} aria-hidden />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search staff by name or email"
            aria-label="Search staff by name or email"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value as StaffRole | "all")}
          aria-label="Filter by role"
        >
          <option value="all">All roles</option>
          {ALL_ROLES.map((r) => (
            <option key={r} value={r}>
              {ROLE_LABELS[r]}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as "all" | "active" | "suspended")}
          aria-label="Filter by status"
        >
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="suspended">Suspended</option>
        </select>
      </div>

      {staffQuery.isPending ? (
        <Loading />
      ) : staffList.length === 0 ? (
        <EmptyState icon={Users} title="No matching staff accounts">
          Try clearing filters or create a new staff account above.
        </EmptyState>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Staff member</th>
                <th>Roles</th>
                <th>Status</th>
                <th className="num">Sessions</th>
                <th>Last sign-in</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {staffList.map((member) => {
                const editable = canModifyTarget(member);
                const isSelf = member.id === me.id;
                const isEditing = editingRolesId === member.id;
                return (
                  <tr key={member.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>
                        {member.name} {isSelf ? <span className="tag">You</span> : null}
                      </div>
                      <div className="subtle">{member.email}</div>
                    </td>
                    <td>
                      {isEditing ? (
                        <div className="stack" style={{ gap: "var(--space-2)" }}>
                          <div className="row row--wrap">
                            {ALL_ROLES.map((role) => {
                              const elevated = role === "owner" || role === "academic_admin";
                              const locked = elevated && !can.manageAdmins(me);
                              return (
                                <label key={role} className="check" style={{ fontSize: "var(--text-xs)" }}>
                                  <input
                                    type="checkbox"
                                    checked={draftRoles.includes(role)}
                                    disabled={locked}
                                    onChange={() => toggleRoleIn(draftRoles, role, setDraftRoles)}
                                  />
                                  {ROLE_LABELS[role]}
                                </label>
                              );
                            })}
                          </div>
                          <div className="row">
                            <Button
                              size="sm"
                              variant="primary"
                              loading={updateRolesMutation.isPending}
                              onClick={() => updateRolesMutation.mutate({ id: member.id, roles: draftRoles })}
                            >
                              Save roles
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => setEditingRolesId(null)}>
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="row row--wrap" style={{ gap: "6px" }}>
                          {member.roles.map((r) => (
                            <span key={r} className={`badge badge--${ROLE_TONES[r]}`}>
                              {ROLE_LABELS[r]}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td>
                      {member.suspendedAt ? (
                        <div>
                          <span className="badge badge--dot badge--red">Suspended</span>
                          {member.suspendedReason ? (
                            <div className="subtle" style={{ marginTop: 2 }}>
                              {member.suspendedReason}
                            </div>
                          ) : null}
                        </div>
                      ) : (
                        <span className="badge badge--dot badge--green">Active</span>
                      )}
                    </td>
                    <td className="num">{member.activeSessions}</td>
                    <td className="subtle">
                      {member.lastSignInAt ? <TimeAgo iso={member.lastSignInAt} /> : "Never"}
                    </td>
                    <td style={{ textAlign: "right" }}>
                      {editable ? (
                        <div className="row" style={{ justifyContent: "flex-end", flexWrap: "wrap" }}>
                          <Button
                            size="sm"
                            variant="ghost"
                            icon={ShieldCheck}
                            onClick={() => {
                              setEditingRolesId(member.id);
                              setDraftRoles([...member.roles]);
                            }}
                          >
                            Roles
                          </Button>
                          {!isSelf ? (
                            <Button
                              size="sm"
                              variant="ghost"
                              icon={KeyRound}
                              onClick={async () => {
                                const ok = await confirm({
                                  title: `Reset password for ${member.name}?`,
                                  message:
                                    "This generates a new one-time password and signs out all existing sessions.",
                                  confirmLabel: "Reset password",
                                });
                                if (ok) resetPasswordMutation.mutate(member);
                              }}
                            >
                              Reset PW
                            </Button>
                          ) : null}
                          {member.activeSessions > 0 && !isSelf ? (
                            <Button
                              size="sm"
                              variant="ghost"
                              icon={LogOut}
                              onClick={() => revokeMutation.mutate(member)}
                            >
                              Sign out
                            </Button>
                          ) : null}
                          {!isSelf && !member.suspendedAt ? (
                            <Button
                              size="sm"
                              variant="danger-ghost"
                              icon={UserMinus}
                              onClick={() => {
                                setSuspendTarget(member);
                                setSuspendReason("");
                              }}
                            >
                              Suspend
                            </Button>
                          ) : !isSelf && member.suspendedAt ? (
                            <Button
                              size="sm"
                              icon={UserCheck}
                              onClick={() => reactivateMutation.mutate(member.id)}
                            >
                              Reactivate
                            </Button>
                          ) : null}
                        </div>
                      ) : (
                        <span className="subtle">
                          <ShieldAlert size={14} style={{ verticalAlign: "text-bottom" }} aria-hidden /> Super
                          Admin only
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div style={{ marginTop: "var(--space-6)" }}>
        <Card
          title="Role permission matrix"
          description="Server-enforced privileges across Super Admin, Admin, Teacher, Reviewer, Author, and Support."
          bodyClassName=""
        >
          <div className="table-wrap" style={{ border: 0, boxShadow: "none" }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Write & Import Content</th>
                  <th>Peer Review</th>
                  <th>Publish & Syllabus</th>
                  <th>Learners & Overview</th>
                  <th>Staff & Audit</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <span className="badge badge--red">Super Admin</span>
                  </td>
                  <td>Yes</td>
                  <td>Yes</td>
                  <td>Yes</td>
                  <td>Yes</td>
                  <td>All roles + System Ops</td>
                </tr>
                <tr>
                  <td>
                    <span className="badge badge--blue">Admin</span>
                  </td>
                  <td>Yes</td>
                  <td>Yes</td>
                  <td>Yes</td>
                  <td>Yes</td>
                  <td>Non-admin staff + Audit</td>
                </tr>
                <tr>
                  <td>
                    <span className="badge badge--violet">Teacher</span>
                  </td>
                  <td>Yes</td>
                  <td>Yes (two-person)</td>
                  <td>View only</td>
                  <td>Yes</td>
                  <td>No</td>
                </tr>
                <tr>
                  <td>
                    <span className="badge badge--amber">Reviewer</span>
                  </td>
                  <td>No</td>
                  <td>Yes + Triage</td>
                  <td>No</td>
                  <td>No</td>
                  <td>No</td>
                </tr>
                <tr>
                  <td>
                    <span className="badge badge--green">Author</span>
                  </td>
                  <td>Yes</td>
                  <td>No</td>
                  <td>No</td>
                  <td>No</td>
                  <td>No</td>
                </tr>
                <tr>
                  <td>
                    <span className="badge badge--gray">Support</span>
                  </td>
                  <td>No</td>
                  <td>Mistake triage</td>
                  <td>No</td>
                  <td>Yes + System Health</td>
                  <td>No</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
