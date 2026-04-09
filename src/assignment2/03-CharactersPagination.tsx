/**
 * Assignment 102 — ข้อ 3: Pagination + TanStack Query
 * เปลี่ยนหน้า → queryKey มี page → ดึงข้อมูลใหม่ผ่าน getCharactersPage
 */
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getCharactersPage } from "./API/rick.api";
import { RickCard } from "./components/RickCard";

export default function CharactersPaginationAssign() {
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

 
  return (
    <section>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 16,
        }}
      >
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          ก่อนหน้า
        </button>
        <span>
          หน้า {page} / {totalPages}
        </span>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        >
          ถัดไป
        </button>
      </div>
      <p style={{ color: "#666", fontSize: "0.9rem", marginBottom: 12 }}>
        ทั้งหมด {0} ตัวละคร (จาก API)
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
