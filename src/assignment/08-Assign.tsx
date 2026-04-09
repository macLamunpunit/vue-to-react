/**
 * =============================================================================
 * แบบฝึกหัดที่ 9: List Rendering (v-for → .map)
 * =============================================================================
 * โจทย์: นำ array ผลไม้มาวนแสดงเป็น &lt;li&gt; ภายใน &lt;ul&gt;
 *
 * Vue 2:
 *   <li v-for="fruit in fruits" :key="fruit.id">{{ fruit.name }}</li>
 *
 * สิ่งที่ต้องทำใน React:
 * - fruits.map((fruit) => &lt;li key={fruit.id}&gt;...&lt;/li&gt;)
 *
 * คำใบ้: README แบบฝึกหัดที่ 9
 * =============================================================================
 */
export default function Assign08() {
  const fruits = [
    { id: 1, name: 'Apple' },
    { id: 2, name: 'Banana' },
    { id: 3, name: 'Orange' },
  ];

  return (
    <>
      {/* TODO (นักเรียน): แทนที่ด้วย <ul>{fruits.map(...)}</ul> */}
      <p style={{ color: '#c0392b', margin: 0 }}>
        มี fruits {fruits.length} รายการ — ใช้ .map() แสดงเป็นรายการ
      </p>
    </>
  );
}
