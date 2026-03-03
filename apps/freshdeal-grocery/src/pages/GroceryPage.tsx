import { useState } from "react";
import { useAppStore } from "../store/useAppStore";

export const GroceryPage = () => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("produce");
  const [quantity, setQuantity] = useState(1);
  const items = useAppStore((s) => s.groceryItems);
  const recents = useAppStore((s) => s.recents);
  const add = useAppStore((s) => s.addGroceryItem);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);

  return (
    <section className="grid grid-2">
      <div>
        <h2>Grocery List</h2>
        <input placeholder="Item" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
        <input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} min={1} />
        <button onClick={() => name.trim() && add({ name, category, quantity, unit: "unit" })}>Add</button>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <button onClick={() => toggleFavorite(item.id)}>{item.isFavorite ? "?" : "?"}</button>
              {item.name} ({item.category}) x{item.quantity}
              {item.processedWarning ? <span className="warn"> - {item.processedWarning}. Swap: {item.suggestedSwap}</span> : null}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3>Recents</h3>
        <ul>{recents.map((entry) => <li key={entry}>{entry}</li>)}</ul>
      </div>
    </section>
  );
};
