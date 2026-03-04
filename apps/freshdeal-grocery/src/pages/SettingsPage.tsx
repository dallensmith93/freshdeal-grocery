import { useAppStore } from "../store/useAppStore";
import { exportDealsCsv, exportGroceryCsv } from "../domain/phase2";

export const SettingsPage = () => {
  const strictness = useAppStore((s) => s.strictness);
  const setStrictness = useAppStore((s) => s.setStrictness);
  const deals = useAppStore((s) => s.deals);
  const items = useAppStore((s) => s.groceryItems);

  return (
    <section className="panel">
      <h2>Settings</h2>
      <label className="field compact">
        <span>Whole-food strictness</span>
        <select value={strictness} onChange={(e) => setStrictness(e.target.value as typeof strictness)}>
          <option value="strict">Strict</option>
          <option value="balanced">Balanced</option>
          <option value="off">Off</option>
        </select>
      </label>
      <p>CSV export (Phase 2 code path)</p>
      <details>
        <summary>Deals CSV</summary>
        <pre>{exportDealsCsv(deals)}</pre>
      </details>
      <details>
        <summary>Grocery CSV</summary>
        <pre>{exportGroceryCsv(items)}</pre>
      </details>
    </section>
  );
};
