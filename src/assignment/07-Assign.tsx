import { useState } from 'react';

/**
 * =============================================================================
 * แบบฝึกหัดที่ 8: Conditional Rendering (v-if / v-else)
 * =============================================================================
 * โจทย์: สลับข้อความตามว่า login แล้วหรือยัง
 *
 * Vue 2:
 *   <div v-if="isLoggedIn">Hello, Admin</div>
 *   <div v-else>Please Login</div>
 *
 * สิ่งที่ต้องทำใน React:
 * - useState สำหรับ isLoggedIn (boolean)
 * - ใน JSX ใช้ ternary: condition ? ... : ...
 * - ปุ่มสลับค่า isLoggedIn
 *
 * คำใบ้: README แบบฝึกหัดที่ 8
 * =============================================================================
 */
export default function Assign07() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      {/* TODO (นักเรียน): แสดง Hello, Admin / Please Login ด้วย ternary */}
      <p style={{ color: '#c0392b', margin: 0 }}>isLoggedIn = {String(isLoggedIn)} — แสดงผลตามโจทย์</p>
      <button type="button" onClick={() => setIsLoggedIn(!isLoggedIn)} style={{ marginTop: '10px' }}>
        Toggle Login
      </button>
    </>
  );
}
