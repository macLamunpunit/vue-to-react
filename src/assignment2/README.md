# Assignment 2 — React 102 + Rick and Morty API

แบบฝึกหัดนี้ผูกกับบทเรียน **React 102** โดยให้ฝึก **ยิง API** ผ่านเลเยอร์ `src/assignment2/API/rick.api.ts` (ไม่เรียก URL ตรงๆ ใน component ถ้าเป็นไปได้)

## API ที่เตรียมไว้

| ฟังก์ชัน | คำอธิบาย |
|---------|----------|
| `getCharacters()` | รายการตัวละครหน้าแรก |
| `getCharactersPage(page)` | รายการตามเลขหน้า |
| `getCharactersByName(name)` | ค้นหาชื่อ (ว่าง = ชุดหน้าแรกเหมือน `getCharacters`) |

ทุกฟังก์ชันโยน `Error` เมื่อ HTTP ไม่สำเร็จ (เช่น 404 เมื่อค้นหาไม่เจอ)

## แท็บในแอป

1. **01 — API + useEffect**  
   ดึงข้อมูลด้วย `useEffect` + `useState` ตามแนวบทเรียน 102 หมวด 4

2. **02 — TanStack Query**  
   ใช้ `useQuery` กับ `getCharacters()` — จัดการ loading / error ผ่าน React Query

3. **03 — Pagination**  
   ใช้ `useState` เก็บเลขหน้า + `useQuery` เรียก `getCharactersPage(page)` — `queryKey` ต้องมี `page`

4. **04 — ค้นหา + Hook Form**  
   ใช้ `react-hook-form` ส่งคำค้น + `useQuery` เรียก `getCharactersByName`

## โจทย์เสริม (ทำเพิ่มเอง)

- แยกการ์ดตัวละครเป็น component ย่อยที่รับ `Result` เป็น props (ฝึก TypeScript props)
- เก็บ “ตัวละครที่ชอบ” ด้วย global state (เช่น Jotai แบบใน `src/102/store/bearStore.ts`) แล้วแสดงรายการแยก
- จัดการกรณีค้นหาแล้ว API ตอบ 404 ให้ผู้ใช้เห็นข้อความเป็นมิตร แทน stack trace

## รันในโปรเจกต์

โหมด **แบบฝึกหัด (Assignment)** → เลือก **102 — Rick API**
