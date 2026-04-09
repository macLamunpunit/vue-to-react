/**
 * =============================================================================
 * แบบฝึกหัดที่ 10: Event Handling (ส่ง parameter)
 * =============================================================================
 * โจทย์: กดปุ่มแล้วส่งค่า ID เข้าไปในฟังก์ชัน
 *
 * Vue 2: @click="deleteItem(item.id)"
 *
 * สิ่งที่ต้องทำใน React:
 * - onClick={() => deleteItem(id)} — ห้ามเขียน onClick={deleteItem(id)} เพราะจะรันทันที
 *
 * คำใบ้: README แบบฝึกหัดที่ 10
 * =============================================================================
 */
export default function Assign09() {
  const id = 99;

  // TODO (นักเรียน): ประกาศ deleteItem(itemId) ที่ console.log แล้วใส่ปุ่ม:
  // <button type="button" onClick={() => deleteItem(id)}>Delete</button>
  // ห้ามใช้ onClick={deleteItem(id)} — จะรันทันทีโดยไม่ต้องคลิก

  return (
    <>
      <p style={{ color: '#888', margin: '0 0 8px', fontSize: '0.9rem' }}>id ตัวอย่าง = {id}</p>
      <p style={{ color: '#c0392b', margin: 0 }}>เพิ่มฟังก์ชัน + ปุ่ม Delete ตามคอมเมนต์ด้านบน</p>
    </>
  );
}
