import { useState } from 'react';

/**
 * =============================================================================
 * แบบฝึกหัดที่ 6: Watchers (useEffect จับการเปลี่ยน state)
 * =============================================================================
 * โจทย์: เมื่อพิมพ์เปลี่ยนค่าในช่องค้นหา ให้ console.log ค่านั้น
 *
 * Vue 2: watch: { keyword(newVal) { console.log("Searching for:", newVal); } }
 *
 * สิ่งที่ต้องทำใน React:
 * - import useEffect
 * - useEffect ที่ dependency มี keyword — เมื่อ keyword เปลี่ยนให้ log
 * - input แบบ controlled: value={keyword} onChange={...}
 *
 * คำใบ้: README แบบฝึกหัดที่ 6
 * =============================================================================
 */
export default function Assign05() {
  const [keyword, setKeyword] = useState('');

  // TODO (นักเรียน): useEffect(() => { console.log("Searching for:", keyword); }, [keyword]);

  return (
    <>
      <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem' }}>
        ค้นหา
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="พิมพ์เพื่อทดสอบ watcher"
          style={{ display: 'block', marginTop: '4px', padding: '8px', width: '100%', maxWidth: '320px' }}
        />
      </label>
      <p style={{ color: '#c0392b', fontSize: '0.85rem', margin: '8px 0 0' }}>
        เปิด DevTools → Console แล้วเพิ่ม useEffect ตามโจทย์
      </p>
    </>
  );
}
