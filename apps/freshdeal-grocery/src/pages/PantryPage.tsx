import { FormEvent, useState } from "react";
import { useAppStore } from "../store/useAppStore";
import { lowStockAlerts } from "../domain/phase2";

export const PantryPage = () => {
  const pantry = useAppStore((s) => s.pantry);
  const add = useAppStore((s) => s.addPantryItem);
  const [name, setName] = useState("beans");
  const [qty, setQty] = useState(1);
  const [threshold, setThreshold] = useState(2);
  const alerts = lowStockAlerts(pantry);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      return;
    }
    add({ itemName: name, quantity: qty, threshold, unit: "unit" });
    setName("");
  };

  return (
    <section className="panel">
      <h2>Pantry (Phase 2)</h2>
      <form className="form-grid form-grid-2" onSubmit={onSubmit}>
        <label className="field">
          <span>Item</span>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="field">
          <span>Quantity</span>
          <input type="number" value={qty} onChange={(e) => setQty(Number(e.target.value))} />
        </label>
        <label className="field">
          <span>Low stock threshold</span>
          <input type="number" value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} />
        </label>
        <button className="btn btn-primary" type="submit">Add pantry item</button>
      </form>
      <h3>Low stock alerts</h3>
      <ul className="list">{alerts.map((a) => <li key={a.id}>{a.itemName} low ({a.quantity} left)</li>)}</ul>
    </section>
  );
};
