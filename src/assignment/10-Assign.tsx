/**
 * =============================================================================
 * แบบฝึกหัดที่ 11: Two-way binding (v-model → controlled input)
 * =============================================================================
 * โจทย์: ฟอร์มกรอกชื่อ — พิมพ์แล้ว state อัปเดต และแสดงข้อความด้านล่าง
 *
 * Vue 2: v-model="username"
 *
 * สิ่งที่ต้องทำใน React:
 * - useState สำหรับ username
 * - input: value={username} และ onChange ที่ setUsername(e.target.value)
 * - แสดง Your name: {username}
 *
 * คำใบ้: README แบบฝึกหัดที่ 11
 * =============================================================================
 */
export default function Assign10() {
  // TODO (นักเรียน): const [username, setUsername] = useState("");

  return (
    <>
      {/* TODO: controlled input + แสดงชื่อ */}
      <p style={{ color: '#c0392b', margin: 0 }}>สร้าง controlled component ตามโจทย์</p>
    </>
  );
}
