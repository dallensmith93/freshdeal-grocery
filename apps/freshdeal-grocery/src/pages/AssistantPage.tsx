import { useState } from "react";
import { useAppStore } from "../store/useAppStore";

export const AssistantPage = () => {
  const [mealText, setMealText] = useState("tacos");
  const generate = useAppStore((s) => s.aiGenerateFromMealText);
  const scan = useAppStore((s) => s.aiScanCurrentList);
  const split = useAppStore((s) => s.getStoreSplitPlan);

  return (
    <section className="panel">
      <h2>AI Assistant</h2>
      <label className="field">
        <span>Describe meals or shopping goals</span>
        <textarea value={mealText} onChange={(e) => setMealText(e.target.value)} rows={5} />
      </label>
      <div className="row">
        <button className="btn btn-primary" onClick={() => generate(mealText)}>Meal text -&gt; list</button>
        <button className="btn btn-secondary" onClick={scan}>Scan processed + swaps</button>
      </div>
      <h3>Store split plan</h3>
      <ul className="list">
        {split().map((row) => (
          <li key={`${row.itemName}:${row.store}`}>{row.itemName}: {row.store} ({row.reason})</li>
        ))}
      </ul>
    </section>
  );
};
