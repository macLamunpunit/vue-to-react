/**
 * Assignment 102 — ข้อ 1: Basic API (บทเรียน 102 หมวด 4)
 * เรียก getCharacters() จาก API/rick.api.ts ด้วย useEffect + useState
 */
import { useEffect, useState } from "react";
import { getCharacters, type Result } from "./API/rick.api";
import { RickCard } from "./components/RickCard";

export default function BasicCharactersAssign() {
  const [characters, setCharacters] = useState<Result[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
  }, []);

  if (isLoading) {
    return <p>กำลังโหลด...</p>;
  }

  if (error) {
    return <p style={{ color: "#c00" }}>ผิดพลาด: {error}</p>;
  }

  return (
    <section>
      <p style={{ color: "#666", marginBottom: 16 }}>
        แหล่งข้อมูล: <code>getCharacters()</code> → rickandmortyapi.com
      </p>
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
