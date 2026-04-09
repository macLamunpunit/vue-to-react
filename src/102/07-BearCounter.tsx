/**
 * React 102 — หมวด 6: Jotai — useAtom(bearsAtom) ภายใต้ Provider store={bearStore}
 */
import { useAtom } from "jotai";
import { bearsAtom } from "./store/bearStore";

export default function BearCounter() {
  const [bears, setBears] = useAtom(bearsAtom);

  return (
    <section>
      <h1 style={{ marginTop: 0 }}>จำนวนหมี: {bears}</h1>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button type="button" onClick={() => setBears((n) => n + 1)}>
          เพิ่มหมี
        </button>
        <button type="button" onClick={() => setBears(0)}>
          ลบหมีทั้งหมด
        </button>
      </div>
    </section>
  );
}
