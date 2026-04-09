/**
 * =============================================================================
 * แบบฝึกหัดที่ 3: State (useState)
 * =============================================================================
 * โจทย์: สร้างระบบกด Like ง่าย ๆ ที่มีตัวเลขเพิ่มขึ้นทุกครั้งที่กด
 *
 * Vue 2:
 *   data() { return { likes: 0 } },
 *   methods: { addLike() { this.likes += 1; } }
 *
 * สิ่งที่ต้องทำใน React:
 * - import useState จาก "react"
 * - สร้าง state ชื่อ likes
 * - สร้างฟังก์ชัน addLike ที่อัปเดตด้วย setLikes (ห้าม mutate likes โดยตรง)
 * - ปุ่มแสดงจำนวน Like และ onClick เรียก addLike
 *
 * คำใบ้: เฉลยอยู่ใน src/assignment/README.md (แบบฝึกหัดที่ 3)
 * =============================================================================
 */
export default function Assign02() {
  // TODO (นักเรียน): const [likes, setLikes] = useState(0);

  return (
    <>
      {/* TODO (นักเรียน): แทนที่ด้วย <button onClick={...}>Likes: {likes}</button> */}
      <p style={{ color: '#c0392b', margin: 0 }}>
        ⬆️ เพิ่ม useState และปุ่ม Like ตามโจทย์
      </p>
    </>
  );
}
