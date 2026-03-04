import { useState } from "react";
import { useAppStore } from "../store/useAppStore";

export const MealsPage = () => {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [meals, setMeals] = useState("beans, rice\nbroccoli, tofu");
  const setMealPlan = useAppStore((s) => s.setMealPlan);
  const generate = useAppStore((s) => s.generateListFromMealPlan);

  return (
    <section className="panel">
      <h2>Meal Planner (Phase 2)</h2>
      <div className="form-grid">
        <label className="field compact">
          <span>Date</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label className="field">
          <span>Meals (one line each)</span>
          <textarea value={meals} onChange={(e) => setMeals(e.target.value)} rows={6} />
        </label>
      </div>
      <div className="row">
        <button className="btn btn-primary" onClick={() => setMealPlan([{ date, meals: meals.split(/\r?\n/).filter(Boolean) }])}>Save Week View</button>
        <button className="btn btn-secondary" onClick={generate}>Auto-generate list</button>
      </div>
    </section>
  );
};
