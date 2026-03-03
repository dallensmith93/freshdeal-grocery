import { useState } from "react";
import { useAppStore } from "../store/useAppStore";
import { lowStockAlerts } from "../domain/phase2";

export const PantryPage = () => {
  const pantry = useAppStore((s) => s.pantry);
  const add = useAppStore((s) => s.addPantryItem);
  const [name, setName] = useState("beans");
  const [qty, setQty] = useState(1);
  const [threshold, setThreshold] = useState(2);
  const alerts = lowStockAlerts(pantry);

  return (
    <section>
      <h2>Pantry (Phase 2)</h2>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <input type="number" value={qty} onChange={(e) => setQty(Number(e.target.value))} />
      <input type="number" value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} />
      <button onClick={() => add({ itemName: name, quantity: qty, threshold, unit: "unit" })}>Add pantry item</button>
      <h3>Low stock alerts</h3>
      <ul>{alerts.map((a) => <li key={a.id}>{a.itemName} low ({a.quantity} left)</li>)}</ul>
    </section>
  );
};
