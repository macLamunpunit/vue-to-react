/**
 * Assignment 102 — ข้อ 4 (เสริม): ค้นหาชื่อ + TanStack Query
 * พิมพ์แล้ว submit → เรียก getCharactersByName ผ่าน queryKey ที่มีคำค้น
 */
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { getCharactersByName } from "./API/rick.api";
import { RickCard } from "./components/RickCard";

interface SearchForm {
  name: string;
}

export default function CharactersSearchAssign() {
  

  return (
    <section>
      <form
        onSubmit={() => {}}
        style={{
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          marginBottom: 16,
          alignItems: "flex-start",
        }}
      >
        <div style={{ flex: "1 1 220px", minWidth: 0 }}>
          <input
            placeholder="ค้นหาชื่อ (เช่น Rick)"
            style={{
              width: "100%",
              padding: 8,
              boxSizing: "border-box",
            }}
          />
        </div>
        <button type="submit">ค้นหา</button>
      </form>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          display: "grid",
          gap: 12,
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        }}
      >
        {/* <RickCard key={c.id} image={c.image} name={c.name} status={c.status} species={c.species} /> */}
      </ul>
    </section>
  );
}
