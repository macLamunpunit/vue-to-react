/**
 * React 102 — หมวด 3: Slots ใน React
 * Default slot = children | Named slots = ส่ง ReactNode ผ่าน props
 */
import type { ReactNode } from "react";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        border: "1px solid #61dafb",
        padding: 12,
        borderRadius: 8,
        marginBottom: 16,
      }}
    >
      <nav style={{ marginBottom: 8, fontWeight: 600 }}>My Navbar</nav>
      <main>{children}</main>
    </div>
  );
}

interface ModalProps {
  header: ReactNode;
  content: ReactNode;
}

export function Modal({ header, content }: ModalProps) {
  return (
    <div
      style={{
        border: "1px solid #888",
        borderRadius: 8,
        overflow: "hidden",
        maxWidth: 420,
      }}
    >
      <div style={{ padding: 8, background: "#eee" }}>{header}</div>
      <div style={{ padding: 8 }}>{content}</div>
    </div>
  );
}

export default function SlotsDemo() {
  return (
    <section>
      <h3 style={{ marginTop: 0 }}>Default slot (children)</h3>
      <Layout>
        <h1 style={{ margin: "0 0 8px", fontSize: "1.25rem" }}>เนื้อหาหน้าเว็บ</h1>
        <p style={{ margin: 0 }}>นี่คือของที่จะถูกส่งไปแทนที่ children</p>
      </Layout>
      <h3>Named slots (props)</h3>
      <Modal
        header={<h2 style={{ margin: 0, fontSize: "1.1rem" }}>แจ้งเตือน</h2>}
        content={<p style={{ margin: 0 }}>บันทึกข้อมูลสำเร็จ</p>}
      />
    </section>
  );
}
