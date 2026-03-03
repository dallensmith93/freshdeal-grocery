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
      <header>
        <h1>FreshDeal Grocery</h1>
        <p>{session?.email} ({session?.mode})</p>
        <button onClick={logout}>Logout</button>
      </header>
      <nav>
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} className={({ isActive }) => (isActive ? "active" : "")}>{label}</NavLink>
        ))}
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
};
