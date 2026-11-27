import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, GraduationCap, LogIn } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { api } from "../api/studio.js";
import { Button, ErrorNote, Field } from "../components/ui.js";
import { ME_KEY, useMeQuery } from "./useMe.js";

export function SignInPage() {
  const me = useMeQuery();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signIn = useMutation({
    mutationFn: () => api.signIn(email.trim(), password),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ME_KEY });
      navigate("/", { replace: true });
    },
  });

  if (me.data) return <Navigate to="/" replace />;

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    signIn.mutate();
  };

  return (
    <main className="auth">
      <section className="auth__brand" aria-hidden>
        <div className="brand" style={{ color: "#fff", padding: 0 }}>
          <span className="brand__mark" style={{ background: "rgb(255 255 255 / 0.16)" }}>
            <GraduationCap size={18} />
          </span>
          <span className="brand__name">Studio</span>
        </div>
        <div>
          <h2>Build the lessons Nepal learns from.</h2>
          <p>
            Write, check and publish curriculum-aligned lessons and questions for SEE students, in Nepali and
            English.
          </p>
        </div>
        <ul className="auth__points">
          <li>
            <CheckCircle2 size={18} /> Every item is checked by a second person
          </li>
          <li>
            <CheckCircle2 size={18} /> Maths, images and marking schemes built in
          </li>
          <li>
            <CheckCircle2 size={18} /> Made for students on low-cost phones
          </li>
        </ul>
      </section>
      <section className="auth__form">
        <form className="auth__card" onSubmit={onSubmit}>
          <div>
            <h1>Sign in to Studio</h1>
            <p className="muted" style={{ marginTop: "var(--space-1)" }}>
              Use the staff account your team gave you.
            </p>
          </div>
          <Field label="Email">
            <input
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>
          <Field label="Password">
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Field>
          <ErrorNote error={signIn.error} />
          <Button type="submit" variant="primary" size="lg" icon={LogIn} loading={signIn.isPending} block>
            Sign in
          </Button>
          <p className="subtle">Forgotten your password? Ask an owner to reset it.</p>
        </form>
      </section>
    </main>
  );
}
