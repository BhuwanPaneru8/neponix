import { useMutation } from "@tanstack/react-query";
import { KeyRound, ShieldCheck } from "lucide-react";
import { type FormEvent, useState } from "react";
import { api } from "../api/studio.js";
import { useMe } from "../auth/useMe.js";
import { useToast } from "../components/feedback.js";
import { Alert, Avatar, Button, Card, ErrorNote, Field, PageHeader } from "../components/ui.js";

const MIN_LENGTH = 12;

/** The signed-in person's account: who they are and changing their password. */
export function AccountPage() {
  const me = useMe();
  const toast = useToast();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [repeat, setRepeat] = useState("");
  const [done, setDone] = useState(false);
  const change = useMutation({
    mutationFn: () => api.changePassword(current, next),
    onSuccess: () => {
      setCurrent("");
      setNext("");
      setRepeat("");
      setDone(true);
      toast("Password changed");
    },
  });
  const tooShort = next.length > 0 && next.length < MIN_LENGTH;
  const mismatch = repeat.length > 0 && next !== repeat;
  const sameAsOld = next.length > 0 && next === current;
  const ready = current.length > 0 && next.length >= MIN_LENGTH && next === repeat && !sameAsOld;
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (ready) change.mutate();
  };

  return (
    <div className="page page--narrow">
      <PageHeader title="Account" />
      <div className="stack stack--lg">
        <Card>
          <div className="row" style={{ gap: "var(--space-4)" }}>
            <span style={{ transform: "scale(1.5)", margin: "0 var(--space-2)" }}>
              <Avatar name={me.name} />
            </span>
            <div className="grow">
              <div style={{ fontWeight: 600, fontSize: "var(--text-lg)" }}>{me.name}</div>
              <div className="muted">{me.email}</div>
              <div className="row row--wrap" style={{ marginTop: "var(--space-2)" }}>
                {me.roles.map((r) => (
                  <span key={r} className="badge badge--blue">
                    {r.replace("_", " ")}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <form onSubmit={onSubmit}>
          <Card
            title={
              <span className="row">
                <KeyRound size={16} aria-hidden /> Change password
              </span>
            }
            description="Use at least 12 characters. A short sentence you will remember works well. Other devices are signed out."
            footer={
              <Button type="submit" variant="primary" disabled={!ready} loading={change.isPending}>
                Change password
              </Button>
            }
          >
            <div className="stack">
              {done ? (
                <Alert tone="success" title="Password changed">
                  You stay signed in here; every other device has been signed out.
                </Alert>
              ) : null}
              <Field label="Current password">
                <input
                  type="password"
                  autoComplete="current-password"
                  value={current}
                  onChange={(e) => setCurrent(e.target.value)}
                  required
                />
              </Field>
              <Field
                label="New password"
                hint={
                  tooShort
                    ? `${MIN_LENGTH - next.length} more characters needed`
                    : `At least ${MIN_LENGTH} characters`
                }
              >
                <input
                  type="password"
                  autoComplete="new-password"
                  value={next}
                  onChange={(e) => setNext(e.target.value)}
                  minLength={MIN_LENGTH}
                  maxLength={128}
                  required
                />
              </Field>
              <Field label="Repeat new password">
                <input
                  type="password"
                  autoComplete="new-password"
                  value={repeat}
                  onChange={(e) => setRepeat(e.target.value)}
                  required
                />
              </Field>
              {mismatch ? <p className="error">The new passwords do not match.</p> : null}
              {sameAsOld ? <p className="error">Choose a password different from the current one.</p> : null}
              <ErrorNote error={change.error} />
              <p className="subtle row">
                <ShieldCheck size={14} aria-hidden /> Password changes are recorded in the audit log.
              </p>
            </div>
          </Card>
        </form>
      </div>
    </div>
  );
}
