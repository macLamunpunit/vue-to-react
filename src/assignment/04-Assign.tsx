import { useState } from 'react';

/**
 * =============================================================================
 * แบบฝึกหัดที่ 5: Computed (คำนวณจาก state)
 * =============================================================================
 * โจทย์: มี price และ qty ให้คำนวณราคารวม (price * qty)
 *
 * Vue 2: computed: { totalPrice() { return this.price * this.qty; } }
 *
 * สิ่งที่ต้องทำใน React:
 * - ใช้ useState สำหรับ price (เริ่ม 100) และ qty (เริ่ม 3) — หรือตามที่อาจารย์กำหนด
 * - ประกาศตัวแปร totalPrice = price * qty (ไม่ต้องใช้ Hook พิเศษสำหรับเคสง่าย ๆ)
 * - แสดง Total และปุ่มเพิ่ม qty (optional ตาม README)
 *
 * คำใบ้: README แบบฝึกหัดที่ 5
 * =============================================================================
 */
export default function Assign04() {
  const [price] = useState(100);
  const [qty, setQty] = useState(3);

  // TODO (นักเรียน): const totalPrice = ...

  return (
    <>
      {/* TODO: แสดง <p>Total: {totalPrice} THB</p> และปุ่ม Add Qty */}
      <p style={{ color: '#888', margin: 0 }}>
        price={price}, qty={qty} — คำนวณ totalPrice และแสดงผล
      </p>
      <button type="button" onClick={() => setQty(qty + 1)} style={{ marginTop: '8px' }}>
        Add Qty (ตัวอย่าง — ปรับให้ตรงโจทย์ของคุณ)
      </button>
    </>
  );
}
