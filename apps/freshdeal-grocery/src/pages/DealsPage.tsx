import { useState } from "react";
import { useAppStore } from "../store/useAppStore";
import { findBestDeal } from "../domain/deals";

export const DealsPage = () => {
  const [itemName, setItemName] = useState("");
  const [store, setStore] = useState("Store A");
  const [price, setPrice] = useState(0);
  const [unitAmount, setUnitAmount] = useState(1);
  const [unitLabel, setUnitLabel] = useState("lb");
  const addDeal = useAppStore((s) => s.addDeal);
  const deals = useAppStore((s) => s.deals);

  return (
    <section>
      <h2>Deals</h2>
      <input placeholder="Item" value={itemName} onChange={(e) => setItemName(e.target.value)} />
      <input placeholder="Store" value={store} onChange={(e) => setStore(e.target.value)} />
      <input type="number" step="0.01" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
      <input type="number" step="0.01" value={unitAmount} onChange={(e) => setUnitAmount(Number(e.target.value))} />
      <input value={unitLabel} onChange={(e) => setUnitLabel(e.target.value)} />
      <button onClick={() => addDeal({ itemName, store, price, unitAmount, unitLabel })}>Quick Add Deal</button>
      <ul>
        {deals.map((deal) => {
          const best = findBestDeal(deal.itemName, deals);
          return (
            <li key={deal.id}>
              {deal.itemName} at {deal.store}: ${deal.pricePerUnit}/{deal.unitLabel}
              {best?.id === deal.id ? <span className="success"> BEST DEAL</span> : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
};
