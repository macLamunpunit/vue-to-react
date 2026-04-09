/**
 * แท็บรวมตัวอย่าง React 102 — อ่านคู่กับ src/102/README.md
 */
import { Provider } from "jotai";
import { useState } from "react";
import { bearStore } from "./store/bearStore";
import TypeScriptPropsDemo from "./01-TypeScriptProps";
import TypeScriptStateDemo from "./02-TypeScriptState";
import RulesImmutabilityDemo from "./03-RulesImmutability";
import SlotsDemo from "./04-Slots";
import UserList from "./05-UserList";
import RegisterForm from "./06-RegisterForm";
import BearCounter from "./07-BearCounter";
import TodoListQuery from "./08-TodoListQuery";

const sections = [
  { id: "01", label: "01 — TS Props", component: <TypeScriptPropsDemo /> },
  { id: "02", label: "02 — TS State", component: <TypeScriptStateDemo /> },
  { id: "03", label: "03 — Immutability", component: <RulesImmutabilityDemo /> },
  { id: "04", label: "04 — Slots", component: <SlotsDemo /> },
  { id: "05", label: "05 — API (fetch)", component: <UserList /> },
  { id: "06", label: "06 — Hook Form", component: <RegisterForm /> },
  { id: "07", label: "07 — Jotai", component: <BearCounter /> },
  { id: "08", label: "08 — TanStack Query", component: <TodoListQuery /> },
];

export default function Workshop102Root() {
  const [activeTab, setActiveTab] = useState(sections[0].id);
  const active = sections.find((s) => s.id === activeTab);

  return (
    <Provider store={bearStore}>
    <div>
      <p style={{ color: "#555", marginBottom: 20 }}>
        เอกสาร: <code>src/102/README.md</code> — แพ็กเกจ:{" "}
        <code>react-hook-form</code>, <code>jotai</code>,{" "}
        <code>@tanstack/react-query</code>, <code>axios</code>
      </p>
      <nav
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 24,
          borderBottom: "2px solid #eee",
          paddingBottom: 12,
        }}
      >
        {sections.map((section) => (
          <button
            key={section.id}
            type="button"
            onClick={() => setActiveTab(section.id)}
            style={{
              padding: "8px 12px",
              cursor: "pointer",
              border: "none",
              borderRadius: 6,
              backgroundColor: activeTab === section.id ? "#61dafb" : "#f0f0f0",
              color: activeTab === section.id ? "#000" : "#333",
              fontWeight: activeTab === section.id ? "bold" : "normal",
            }}
          >
            {section.label}
          </button>
        ))}
      </nav>
      <main style={{ minHeight: 320 }}>{active?.component}</main>
    </div>
    </Provider>
  );
}
