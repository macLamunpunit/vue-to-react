/**
 * React 102 — หมวด 1: TypeScript State (useState แบบมี generic)
 */
import { useState } from "react";

interface User {
  id: number;
  name: string;
}

export default function TypeScriptStateDemo() {
  const [user, setUser] = useState<User | null>(null);

  return (
    <section>
      <p style={{ color: "#666", marginBottom: 16 }}>
        ดูโค้ดใน <code>src/102/02-TypeScriptState.tsx</code>
      </p>
      <p style={{ fontSize: "1.25rem", marginBottom: 12 }}>
        {user ? user.name : "Guest"}
      </p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button type="button" onClick={() => setUser({ id: 1, name: "สมชาย" })}>
          ตั้ง user
        </button>
        <button type="button" onClick={() => setUser(null)}>
          ล้างเป็น null
        </button>
      </div>
    </section>
  );
}
