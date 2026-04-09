import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ComponentType } from "react";
import { useState } from "react";
import BasicCharactersAssign from "./01-BasicCharacters";
import CharactersQueryAssign from "./02-CharactersQuery";
import CharactersPaginationAssign from "./03-CharactersPagination";
import CharactersSearchAssign from "./04-CharactersSearch";

const queryClient = new QueryClient();

const assignmentSections: {
  id: string;
  label: string;
  Component: ComponentType;
}[] = [
  { id: "01", label: "01 — API + useEffect", Component: BasicCharactersAssign },
  { id: "02", label: "02 — TanStack Query", Component: CharactersQueryAssign },
  { id: "03", label: "03 — Pagination", Component: CharactersPaginationAssign },
  { id: "04", label: "04 — ค้นหา + Hook Form", Component: CharactersSearchAssign },
];

/**
 * แบบฝึกหัด React 102 — ยิง Rick and Morty API ผ่าน src/assignment2/API/rick.api.ts
 * แท็บ 02–04 ใช้ TanStack Query (หุ้ม Provider ที่นี่)
 */
function Assignment102Inner() {
  const [activeId, setActiveId] = useState(assignmentSections[0].id);
  const active = assignmentSections.find((s) => s.id === activeId);
  const ActiveComponent = active?.Component;

  return (
    <div>
      <p style={{ color: "#555", marginBottom: 16 }}>
        อ่านโจทย์และคำแนะนำใน <code>src/assignment2/README.md</code>
      </p>

      <nav
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          marginBottom: "20px",
          borderBottom: "2px solid #eee",
          paddingBottom: "12px",
        }}
      >
        {assignmentSections.map((section) => (
          <button
            key={section.id}
            type="button"
            onClick={() => setActiveId(section.id)}
            style={{
              padding: "8px 12px",
              cursor: "pointer",
              border: "none",
              borderRadius: "6px",
              backgroundColor: activeId === section.id ? "#61dafb" : "#f0f0f0",
              color: activeId === section.id ? "#000" : "#333",
              fontWeight: activeId === section.id ? "bold" : "normal",
              fontSize: "0.85rem",
            }}
          >
            {section.label}
          </button>
        ))}
      </nav>

      <main style={{ minHeight: "320px" }}>
        {ActiveComponent ? <ActiveComponent key={activeId} /> : null}
      </main>
    </div>
  );
}

export default function Assignment102Root() {
  return (
    <QueryClientProvider client={queryClient}>
      <Assignment102Inner />
    </QueryClientProvider>
  );
}
