/**
 * Assignment 102 — ข้อ 2: TanStack Query (บทเรียน 102 หมวด 7)
 * ใช้ useQuery กับ getCharacters() — ไม่ต้องจัดการ loading เองใน useEffect
 */
import { getCharacters } from "./API/rick.api";
import { RickCard } from "./components/RickCard";

export default function CharactersQueryAssign() {

  return (
    <section>
      <p style={{ color: "#666", marginBottom: 16 }}>
        <code>queryKey</code> แยก cache ต่อชุดข้อมูล — ลองเปิด DevTools ของ React
        Query ถ้าติดตั้ง
      </p>
      <ul style={{
          listStyle: "none",
          padding: 0,
          display: "grid",
          gap: 12,
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        }}>
          {/* <RickCard key={c.id} image={c.image} name={c.name} status={c.status} species={c.species} /> */}
      </ul>
    </section>
  );
}
