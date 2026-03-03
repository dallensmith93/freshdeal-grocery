import { useState } from "react";
import { useAppStore } from "../store/useAppStore";

export const MealsPage = () => {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [meals, setMeals] = useState("beans, rice\nbroccoli, tofu");
  const setMealPlan = useAppStore((s) => s.setMealPlan);
  const generate = useAppStore((s) => s.generateListFromMealPlan);

  return (
    <section>
      <h2>Meal Planner (Phase 2)</h2>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <textarea value={meals} onChange={(e) => setMeals(e.target.value)} />
      <button onClick={() => setMealPlan([{ date, meals: meals.split(/\r?\n/).filter(Boolean) }])}>Save Week View</button>
      <button onClick={generate}>Auto-generate list</button>
    </section>
  );
};
