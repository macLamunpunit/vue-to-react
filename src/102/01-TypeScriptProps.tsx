/**
 * React 102 — หมวด 1: TypeScript Props (จาก README)
 * Interface คล้าย prop validations ใน Vue
 */
interface UserProps {
  name: string;
  age: number;
  isAdmin?: boolean;
}

export function UserProfile({ name, age, isAdmin = false }: UserProps) {
  return (
    <div style={{ marginBottom: 12 }}>
      <h2 style={{ margin: 0, fontSize: "1.25rem" }}>
        {name} ({age})
      </h2>
      {isAdmin && <span style={{ color: "#c00", fontWeight: 600 }}>Admin</span>}
    </div>
  );
}

export default function TypeScriptPropsDemo() {
  return (
    <section>
      <p style={{ color: "#666", marginBottom: 16 }}>
        ดูโค้ดใน <code>src/102/01-TypeScriptProps.tsx</code>
      </p>
      <UserProfile name="Somchai" age={30} />
      <UserProfile name="Admin User" age={25} isAdmin />
    </section>
  );
}
