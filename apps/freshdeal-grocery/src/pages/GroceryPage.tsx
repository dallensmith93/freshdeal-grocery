import { FormEvent, useState } from "react";
import { useAppStore } from "../store/useAppStore";

export const GroceryPage = () => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("produce");
  const [quantity, setQuantity] = useState(1);
  const items = useAppStore((s) => s.groceryItems);
  const recents = useAppStore((s) => s.recents);
  const add = useAppStore((s) => s.addGroceryItem);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      return;
    }
    add({ name, category, quantity, unit: "unit" });
    setName("");
    setQuantity(1);
  };

  return (
    <section className="grid grid-2">
      <div className="panel">
        <h2>Grocery List</h2>
        <form className="form-grid" onSubmit={onSubmit}>
          <label className="field">
            <span>Item</span>
            <input placeholder="Bananas" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="field">
            <span>Category</span>
            <input placeholder="Produce" value={category} onChange={(e) => setCategory(e.target.value)} />
          </label>
          <label className="field">
            <span>Qty</span>
            <input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} min={1} />
          </label>
          <button className="btn btn-primary" type="submit">Add Item</button>
        </form>
        <ul className="list">
          {items.map((item) => (
            <li key={item.id}>
              <button className="btn-icon" onClick={() => toggleFavorite(item.id)}>{item.isFavorite ? "★" : "☆"}</button>
              {item.name} ({item.category}) x{item.quantity}
              {item.processedWarning ? <span className="warn"> - {item.processedWarning}. Swap: {item.suggestedSwap}</span> : null}
            </li>
          ))}
        </ul>
      </div>
      <div className="panel">
        <h3>Recents</h3>
        <ul className="list">{recents.map((entry) => <li key={entry}>{entry}</li>)}</ul>
      </div>
    </section>
  );
};
