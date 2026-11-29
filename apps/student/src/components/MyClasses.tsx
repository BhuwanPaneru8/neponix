import type { StudentClassroom, StudentClassroomAssignment } from "@elearning/contracts";
import { formatBsDate } from "@elearning/contracts/calendar";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Circle, School } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Link } from "react-router";
import { api, HttpError } from "../lib/api.js";
import { useAllOutlines } from "../lib/data.js";
import { type StringKey, useT } from "../lib/i18n.js";
import { locateNode } from "../lib/outline.js";
import { Button } from "./ui.js";

const JOIN_ERRORS: Record<number, StringKey> = {
  404: "classJoinNotFound",
  403: "classJoinSetup",
  429: "classJoinTooMany",
};

/** Where an assignment opens: its mock, its chapter page or its lesson. */
function useAssignmentLink() {
  const { entries } = useAllOutlines();
  return (a: StudentClassroomAssignment): string | null => {
    if (a.mockPaperId) return `/mocks/${a.mockPaperId}`;
    if (!a.nodeId) return null;
    for (const { outline } of entries) {
      const hit = outline ? locateNode(outline.subjects, a.nodeId) : null;
      if (hit) return hit.node.kind === "topic" ? `/learn/${a.nodeId}` : `/chapters/${a.nodeId}`;
    }
    return `/learn/${a.nodeId}`;
  };
}

/** Work a teacher set, with its due date and whether it is done (worked out from synced practice). */
export function AssignmentRow({ assignment }: { assignment: StudentClassroomAssignment }) {
  const { t, locale } = useT();
  const linkTo = useAssignmentLink()(assignment);
  const overdue =
    !assignment.completed && assignment.dueAt !== null && Date.parse(assignment.dueAt) < Date.now();
  const content = (
    <>
      {assignment.completed ? (
        <CheckCircle2 size={20} aria-label={t("done")} className="topic-row__done" />
      ) : (
        <Circle size={20} aria-hidden className="topic-row__todo" />
      )}
      <span className="assignment__text">
        <span className="assignment__title">{assignment.title}</span>
        {assignment.dueAt ? (
          <span className={`assignment__due${overdue ? " is-overdue" : ""}`}>
            {overdue ? `${t("classOverdue")} · ` : ""}
            {t("classDue", { date: formatBsDate(new Date(assignment.dueAt), locale) })}
          </span>
        ) : null}
      </span>
    </>
  );
  return linkTo ? (
    <Link to={linkTo} className="assignment">
      {content}
    </Link>
  ) : (
    <span className="assignment">{content}</span>
  );
}

/**
 * The learner's classes (D-081): join with the code a teacher gives, see the work set for each
 * class and open it in one tap. Needs an account, because a teacher sees members by name.
 */
export function MyClasses({ signedIn }: { signedIn: boolean }) {
  const { t } = useT();
  const queryClient = useQueryClient();
  const [code, setCode] = useState("");
  const classes = useQuery({
    queryKey: ["classrooms"],
    queryFn: ({ signal }) => api.myClassrooms(signal),
    enabled: signedIn,
    staleTime: 60_000,
  });
  const join = useMutation({
    mutationFn: (joinCode: string) => api.joinClassroom(joinCode),
    onSuccess: (list) => {
      queryClient.setQueryData<StudentClassroom[]>(["classrooms"], list);
      setCode("");
    },
  });
  const leave = useMutation({
    mutationFn: (id: string) => api.leaveClassroom(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["classrooms"] }),
  });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (code.trim().length >= 4) join.mutate(code.trim());
  };
  const errorKey =
    join.error instanceof HttpError
      ? (JOIN_ERRORS[join.error.status] ?? "classJoinFailed")
      : "classJoinFailed";

  return (
    <section className="settings-card" aria-labelledby="classes-title">
      <h2 id="classes-title" className="settings-card__title">
        <School size={18} aria-hidden /> {t("classesTitle")}
      </h2>
      {!signedIn ? (
        <>
          <p className="muted">{t("classesSignIn")}</p>
          <Link to="/account" className="button button--secondary">
            {t("signIn")}
          </Link>
        </>
      ) : (
        <>
          {(classes.data ?? []).map((c) => (
            <div key={c.id} className="class-block">
              <div className="class-block__head">
                <div>
                  <p className="class-block__name">{c.name}</p>
                  <p className="subtle">{t("classTeacher", { teacher: c.teacherName })}</p>
                </div>
                <button
                  type="button"
                  className="offline-row__remove"
                  disabled={leave.isPending}
                  onClick={() => {
                    if (window.confirm(t("classLeaveConfirm", { name: c.name }))) leave.mutate(c.id);
                  }}
                >
                  {t("classLeave")}
                </button>
              </div>
              {c.assignments.length === 0 ? (
                <p className="muted">{t("classNoWork")}</p>
              ) : (
                <ul className="assignment-list">
                  {c.assignments.map((a) => (
                    <li key={a.id}>
                      <AssignmentRow assignment={a} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <form className="class-join" onSubmit={submit}>
            <label htmlFor="class-code" className="field__label">
              {t("classJoinLabel")}
            </label>
            <div className="class-join__row">
              <input
                id="class-code"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                autoCapitalize="characters"
                autoComplete="off"
                spellCheck={false}
                maxLength={12}
                aria-describedby="class-join-hint"
              />
              <Button type="submit" variant="primary" disabled={join.isPending || code.trim().length < 4}>
                {t("classJoin")}
              </Button>
            </div>
            <span id="class-join-hint" className="field__hint">
              {t("classJoinHint")}
            </span>
          </form>
          {join.isError ? (
            <p className="error" role="alert">
              {t(errorKey)}
            </p>
          ) : null}
        </>
      )}
    </section>
  );
}

/** Home: the teacher's unfinished work, soonest due first, for signed-in learners in a class. */
export function TeacherWork() {
  const { t } = useT();
  const session = useQuery({
    queryKey: ["auth-session"],
    queryFn: ({ signal }) => api.authSession(signal),
    staleTime: 60_000,
    retry: false,
  });
  const signedIn = Boolean(session.data?.user);
  const classes = useQuery({
    queryKey: ["classrooms"],
    queryFn: ({ signal }) => api.myClassrooms(signal),
    enabled: signedIn,
    staleTime: 60_000,
    retry: false,
  });
  const due = (classes.data ?? [])
    .flatMap((c) => c.assignments)
    .filter((a) => !a.completed)
    .sort((a, b) => (a.dueAt ?? "9999").localeCompare(b.dueAt ?? "9999"))
    .slice(0, 3);
  if (due.length === 0) return null;
  return (
    <section className="teacher-work" aria-labelledby="teacher-work-title">
      <h2 id="teacher-work-title" className="teacher-work__title">
        <School size={18} aria-hidden /> {t("homeTeacherWork")}
      </h2>
      <ul className="assignment-list">
        {due.map((a) => (
          <li key={a.id}>
            <AssignmentRow assignment={a} />
          </li>
        ))}
      </ul>
    </section>
  );
}
