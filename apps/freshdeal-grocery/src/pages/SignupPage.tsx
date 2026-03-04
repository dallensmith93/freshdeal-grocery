import { FormEvent, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export const SignupPage = () => {
  const { session, signup, loading } = useAuth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  if (session) {
    return <Navigate to="/app" replace />;
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setStatus("");

    if (username.trim().length < 2) {
      setError("Username must be at least 2 characters.");
      return;
    }

    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords don't match.");
      return;
    }

    try {
      const result = await signup({
        username: username.trim(),
        email: email.trim(),
        password
      });
      setStatus(
        result.message || `Verification email sent to ${email.trim()}. Check inbox and spam, then verify before signing in.`
      );
      setUsername("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to create your account.");
    }
  };

  return (
    <div className="auth-layout">
      <section className="auth-card">
        <p className="eyebrow">Create account</p>
        <h2>Join FreshDeal</h2>
        <p className="auth-copy">Set your username, email, and password. We will send a verification email to activate your account.</p>
        <form className="stack-form" onSubmit={onSubmit}>
          <label className="field">
            <span>Username</span>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="freshshopper"
              autoComplete="username"
            />
          </label>
          <label className="field">
            <span>Email</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              type="email"
              autoComplete="email"
            />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              type="password"
              autoComplete="new-password"
            />
          </label>
          <label className="field">
            <span>Confirm password</span>
            <input
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              type="password"
              autoComplete="new-password"
            />
          </label>
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>
        {error ? <p className="warn">{error}</p> : null}
        {status ? <p className="success">{status}</p> : null}
        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </section>
      <section className="auth-aside">
        <h3>Email verification is required</h3>
        <p>After signup, open your email and confirm the verification link before signing in.</p>
      </section>
    </div>
  );
};
