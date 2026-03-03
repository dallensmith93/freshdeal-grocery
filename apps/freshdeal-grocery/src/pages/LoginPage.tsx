import { FormEvent, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export const LoginPage = () => {
  const { session, login, loading } = useAuth();
  const [email, setEmail] = useState("");

  if (session) {
    return <Navigate to="/app" replace />;
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!email.trim()) {
      return;
    }
    await login(email);
  };

  return (
    <section>
      <h2>Demo Login</h2>
      <p>Enter email for local demo identity. No backend required.</p>
      <form onSubmit={onSubmit}>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" type="email" />
        <button type="submit" disabled={loading}>Login</button>
      </form>
    </section>
  );
};
