/**
 * =============================================================================
 * แบบฝึกหัดที่ 4: Props
 * =============================================================================
 * โจทย์: รับค่าข้อมูลจาก Parent มาแสดงผล
 *
 * Vue 2:
 *   props: ["name", "age"]
 *   template: <h3>{{ name }}</h3>, <p>Age: {{ age }}</p>
 *
 * สิ่งที่ต้องทำใน React:
 * - สร้าง Component ย่อย UserProfile ที่รับ props { name, age } (แนะนำ destructuring)
 * - แสดงใน div.user-profile
 *
 * หมายเหตุ: ในไฟล์นี้ให้ประกาศ UserProfile แล้วเรียกใช้ด้านล่าง เช่น
 *   <UserProfile name="John" age={30} />
 *
 * คำใบ้: เฉลยใน README แบบฝึกหัดที่ 4
 * =============================================================================
 */
function UserProfile({ name, age }: { name: string; age: number }) {
  // TODO (นักเรียน): เปลี่ยนเป็นโครงตามโจทย์ — <div className="user-profile"><h3>...</h3><p>Age: ...</p></div>
  return (
    <div className="user-profile">
      <p style={{ color: '#c0392b', margin: 0 }}>
        TODO: แสดงชื่อ &quot;{name}&quot; และอายุ {age} ใน h3 / p ตาม README
      </p>
    </div>
  );
}

export default function Assign03() {
  return <UserProfile name="John" age={30} />;
}
