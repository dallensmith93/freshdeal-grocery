import { FormEvent, useState } from "react";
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

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!itemName.trim() || !store.trim()) {
      return;
    }
    addDeal({ itemName, store, price, unitAmount, unitLabel });
    setItemName("");
    setPrice(0);
    setUnitAmount(1);
  };

  return (
    <section className="panel">
      <h2>Deals</h2>
      <form className="form-grid form-grid-2" onSubmit={onSubmit}>
        <label className="field">
          <span>Item</span>
          <input placeholder="Apples" value={itemName} onChange={(e) => setItemName(e.target.value)} />
        </label>
        <label className="field">
          <span>Store</span>
          <input placeholder="Store A" value={store} onChange={(e) => setStore(e.target.value)} />
        </label>
        <label className="field">
          <span>Price</span>
          <input type="number" step="0.01" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
        </label>
        <label className="field">
          <span>Unit amount</span>
          <input type="number" step="0.01" value={unitAmount} onChange={(e) => setUnitAmount(Number(e.target.value))} />
        </label>
        <label className="field">
          <span>Unit label</span>
          <input value={unitLabel} onChange={(e) => setUnitLabel(e.target.value)} />
        </label>
        <button className="btn btn-primary" type="submit">Add Deal</button>
      </form>
      <ul className="list">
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
