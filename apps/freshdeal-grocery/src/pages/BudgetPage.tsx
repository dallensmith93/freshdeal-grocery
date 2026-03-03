import { useAppStore } from "../store/useAppStore";

export const BudgetPage = () => {
  const weeklyBudget = useAppStore((s) => s.weeklyBudget);
  const setWeeklyBudget = useAppStore((s) => s.setWeeklyBudget);
  const estimateTotal = useAppStore((s) => s.estimateTotal);
  const estimate = estimateTotal();

  return (
    <section>
      <h2>Budget</h2>
      <label>
        Weekly budget:
        <input type="number" value={weeklyBudget} onChange={(e) => setWeeklyBudget(Number(e.target.value))} />
      </label>
      <p>Estimated total: ${estimate.toFixed(2)}</p>
      <p className={estimate <= weeklyBudget ? "success" : "warn"}>{estimate <= weeklyBudget ? "On budget" : "Over budget"}</p>
    </section>
  );
};
