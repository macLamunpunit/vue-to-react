/**
 * React 102 — หมวด 2: Rules of React — Immutability
 * ห้าม mutate state ตรงๆ ใช้ setState / functional update แทน
 */
import { useState } from "react";

interface DemoState {
  name: string;
  count: number;
}

export default function RulesImmutabilityDemo() {
  const [state, setState] = useState<DemoState>({ name: "React", count: 0 });

  const increment = () => {
    setState((prev) => ({ ...prev, count: prev.count + 1 }));
  };

  return (
    <section>
      <p style={{ color: "#666", marginBottom: 16 }}>
        อัปเดต state ด้วย spread / functional update — ไม่ใช่{" "}
        <code>state.count++</code>
      </p>
      <p style={{ fontSize: "1.25rem" }}>
        {state.name}: {state.count}
      </p>
      <button type="button" onClick={increment} style={{ marginTop: 8 }}>
        เพิ่ม count
      </button>
    </section>
  );
}
