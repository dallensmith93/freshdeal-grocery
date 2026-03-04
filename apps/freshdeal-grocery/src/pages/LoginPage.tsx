import { FormEvent, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export const LoginPage = () => {
  const { session, login, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (session) {
    return <Navigate to="/app" replace />;
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }
    try {
      await login(email, password);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to sign in.");
    }
  };

  return (
    <div className="auth-layout">
      <section className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h2>Sign in to FreshDeal</h2>
        <p className="auth-copy">Sign in with your email and password.</p>
        <form className="stack-form" onSubmit={onSubmit}>
          <label className="field">
            <span>Email</span>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" type="email" autoComplete="email" />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              type="password"
              autoComplete="current-password"
            />
          </label>
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
        {error ? <p className="warn">{error}</p> : null}
        <p className="auth-footer">
          Need an account? <Link to="/signup">Create one</Link>
        </p>
      </section>
      <section className="auth-aside">
        <h3>Shop smarter every week</h3>
        <p>Track grocery costs, compare store deals, and build fast lists from meal ideas.</p>
      </section>
    </div>
  );
};
