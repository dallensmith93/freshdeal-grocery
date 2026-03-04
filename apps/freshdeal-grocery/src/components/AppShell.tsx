import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const links = [
  ["/app/grocery", "Grocery"],
  ["/app/deals", "Deals"],
  ["/app/budget", "Budget"],
  ["/app/assistant", "AI Assistant"],
  ["/app/pantry", "Pantry"],
  ["/app/meals", "Meal Planner"],
  ["/app/settings", "Settings"]
] as const;

export const AppShell = () => {
  const { session, logout } = useAuth();
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">FreshDeal</p>
          <h1>Grocery Command Center</h1>
          <p className="session-label">{session?.email} ({session?.mode})</p>
        </div>
        <button className="btn btn-secondary" onClick={logout}>Logout</button>
      </header>
      <nav className="tab-nav">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} className={({ isActive }) => `tab-link${isActive ? " active" : ""}`}>{label}</NavLink>
        ))}
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
};
