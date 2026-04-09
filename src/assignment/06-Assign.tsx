/**
 * =============================================================================
 * แบบฝึกหัดที่ 7: Lifecycle — Mounted
 * =============================================================================
 * โจทย์: เมื่อ Component โหลดครั้งแรก ให้ console.log ข้อความ (คล้าย mounted)
 *
 * Vue 2: mounted() { console.log("Component is ready! Fetching data..."); }
 *
 * สิ่งที่ต้องทำใน React:
 * - useEffect ที่มี dependency array เป็น [] (ว่าง) = รันครั้งเดียวตอน mount
 * - log: "Component is ready! Fetching data..."
 *
 * (ถ้าต้องการทดลอง cleanup แบบ beforeDestroy ให้ return ฟังก์ชันจาก useEffect)
 *
 * คำใบ้: README แบบฝึกหัดที่ 7
 * =============================================================================
 */
export default function Assign06() {
  // TODO (นักเรียน): import useEffect แล้วเรียก useEffect(..., []);

  return (
    <>
      <h3 style={{ marginTop: 0 }}>Dashboard</h3>
      <p style={{ color: '#c0392b', fontSize: '0.9rem', margin: 0 }}>
        เพิ่ม useEffect ให้ log ตอน mount ตามโจทย์
      </p>
    </>
  );
}
