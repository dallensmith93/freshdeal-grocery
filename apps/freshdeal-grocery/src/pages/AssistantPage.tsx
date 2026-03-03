import { useState } from "react";
import { useAppStore } from "../store/useAppStore";

export const AssistantPage = () => {
  const [mealText, setMealText] = useState("tacos");
  const generate = useAppStore((s) => s.aiGenerateFromMealText);
  const scan = useAppStore((s) => s.aiScanCurrentList);
  const split = useAppStore((s) => s.getStoreSplitPlan);

  return (
    <section>
      <h2>AI Assistant</h2>
      <textarea value={mealText} onChange={(e) => setMealText(e.target.value)} />
      <div>
        <button onClick={() => generate(mealText)}>Meal text -&gt; list</button>
        <button onClick={scan}>Scan processed + swaps</button>
      </div>
      <h3>Store split plan</h3>
      <ul>
        {split().map((row) => (
          <li key={`${row.itemName}:${row.store}`}>{row.itemName}: {row.store} ({row.reason})</li>
        ))}
      </ul>
    </section>
  );
};
