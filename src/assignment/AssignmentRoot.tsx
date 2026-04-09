import type { ComponentType } from 'react';
import { useState } from 'react';
import Assign01 from './01-Assign';
import Assign02 from './02-Assign';
import Assign03 from './03-Assign';
import Assign04 from './04-Assign';
import Assign05 from './05-Assign';
import Assign06 from './06-Assign';
import Assign07 from './07-Assign';
import Assign08 from './08-Assign';
import Assign09 from './09-Assign';
import Assign10 from './10-Assign';

const assignmentSections: {
  id: string;
  label: string;
  Component: ComponentType;
}[] = [
  { id: '01', label: '01 — ข้อ 2 JSX', Component: Assign01 },
  { id: '02', label: '02 — ข้อ 3 State', Component: Assign02 },
  { id: '03', label: '03 — ข้อ 4 Props', Component: Assign03 },
  { id: '04', label: '04 — ข้อ 5 Computed', Component: Assign04 },
  { id: '05', label: '05 — ข้อ 6 Watch', Component: Assign05 },
  { id: '06', label: '06 — ข้อ 7 Mount', Component: Assign06 },
  { id: '07', label: '07 — ข้อ 8 v-if', Component: Assign07 },
  { id: '08', label: '08 — ข้อ 9 v-for', Component: Assign08 },
  { id: '09', label: '09 — ข้อ 10 Event', Component: Assign09 },
  { id: '10', label: '10 — ข้อ 11 v-model', Component: Assign10 },
];

/**
 * Root ของโหมดแบบฝึกหัด — import ไปใช้ใน App.jsx
 * แต่ละแท็บโหลดไฟล์ 01-Assign.tsx … 10-Assign.tsx ตาม README ในโฟลเดอร์นี้
 */
export default function AssignmentRoot() {
  const [activeId, setActiveId] = useState(assignmentSections[0].id);
  const active = assignmentSections.find((s) => s.id === activeId);
  const ActiveComponent = active?.Component;

  return (
    <div>
    

      <nav
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginBottom: '20px',
          borderBottom: '2px solid #eee',
          paddingBottom: '12px',
        }}
      >
        {assignmentSections.map((section) => (
          <button
            key={section.id}
            type="button"
            onClick={() => setActiveId(section.id)}
            style={{
              padding: '8px 12px',
              cursor: 'pointer',
              border: 'none',
              borderRadius: '6px',
              backgroundColor: activeId === section.id ? '#61dafb' : '#f0f0f0',
              color: activeId === section.id ? '#000' : '#333',
              fontWeight: activeId === section.id ? 'bold' : 'normal',
              fontSize: '0.85rem',
            }}
          >
            {section.label}
          </button>
        ))}
      </nav>

      <main style={{ minHeight: '320px' }}>
        {ActiveComponent ? <ActiveComponent key={activeId} /> : null}
      </main>
    </div>
  );
}
