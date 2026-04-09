# React 102: ยกระดับการเขียน React สู่ Production 🚀

---

## 1. TypeScript in React (เขียน React ให้ปลอดภัยขึ้น)

ใน Vue 2 การใช้ TypeScript อาจจะค่อนข้างยุ่งยาก แต่ในโลกของ React (โดยเฉพาะ Functional Components) TypeScript ถือเป็นพลเมืองชั้นหนึ่ง (First-class citizen)

**การกำหนด Type ให้ Props:**

```tsx
// ประกาศ Interface คล้ายๆ การกำหนด prop validations ใน Vue
interface UserProps {
  name: string;
  age: number;
  isAdmin?: boolean; // ใส่ ? หมายถึงไม่บังคับ (Optional)
}

// นำ Interface มาครอบ Props
export default function UserProfile({ name, age, isAdmin = false }: UserProps) {
  return (
    <div>
      <h2>
        {name} ({age})
      </h2>
      {isAdmin && <span>Admin</span>}
    </div>
  );
}
```

**การกำหนด Type ให้ State:**

```tsx
import { useState } from "react";

interface User {
  id: number;
  name: string;
}

export default function App() {
  // กำหนด Type ให้ State (ถ้าเป็นค่าเริ่มต้นง่ายๆ เช่น 0 หรือ "" TS จะเดาได้เอง)
  const [user, setUser] = useState<User | null>(null);

  return <div>{user ? user.name : "Guest"}</div>;
}
```

---

## 2. Rules of React (กฎเหล็กของ React)

คนเขียน Vue มักจะเผลอทำผิดกฎเหล่านี้เมื่อย้ายมา React เราต้องจำ **3 กฎเหล็ก** ให้แม่นยำ:

1. **ห้าม Mutate ข้อมูลตรงๆ (Immutability):** - ❌ `state.name = "John"` (Vue ทำได้ แต่ React ห้ามทำ)
   - ✅ `setState({ ...state, name: "John" })`
2. **ห้ามเรียกใช้ Hook ในเงื่อนไข (Conditional) หรือลูป (Loop):**
   - ❌ `if (isReady) { useEffect(...) }`
   - ✅ `useEffect(...)` ต้องอยู่ระดับบนสุดของ Component เท่านั้น (Top-level)
3. **Component ต้องเป็น Pure Function:**
   - เมื่อ Input (Props/State) เหมือนเดิม Output (UI) ต้องเหมือนเดิมเสมอ ห้ามไปแก้ไขตัวแปรที่อยู่ภายนอก Component

---

## 3. Slots ใน React (การแทรก Content เข้า Component)

ใน Vue เราใช้ `<slot></slot>` แต่ใน React เราใช้สิ่งที่เรียกว่า `children` (เป็น Prop พิเศษ) หรือถ้าเป็น **Named Slots** เราจะใช้วิธีส่ง Component ผ่าน Props

**Default Slot (Vue `<slot>`)**

```tsx
// Layout.tsx
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container">
      <nav>My Navbar</nav>
      <main>{children}</main> {/* ตรงนี้คือ Slot */}
    </div>
  );
}

// App.tsx
<Layout>
  <h1>เนื้อหาหน้าเว็บ</h1>
  <p>นี่คือของที่จะถูกส่งไปแทนที่ children</p>
</Layout>;
```

**Named Slots (ส่งผ่าน Props)**

```tsx
// Modal.tsx
interface ModalProps {
  header: React.ReactNode;
  content: React.ReactNode;
}

export default function Modal({ header, content }: ModalProps) {
  return (
    <div className="modal">
      <div className="modal-header">{header}</div>
      <div className="modal-body">{content}</div>
    </div>
  );
}

// App.tsx
<Modal header={<h2>แจ้งเตือน</h2>} content={<p>บันทึกข้อมูลสำเร็จ</p>} />;
```

---

## 4. Basic API (การดึงข้อมูลแบบดั้งเดิม)

ใน Vue เรามักจะเรียก API ใน `created` หรือ `mounted` ใน React เราจะใช้ `useEffect` ร่วมกับ State เพื่อเก็บข้อมูล, สถานะโหลด, และ Error

```tsx
import { useState, useEffect } from "react";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // ฟังก์ชันดึงข้อมูล
    const fetchUsers = async () => {
      setIsLoading(true);
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        setUsers(data);
      } catch (error) {
        console.error("Error fetching data", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []); // [] = ทำงานแค่ตอน Mounted

  if (isLoading) return <p>Loading...</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

_(หมายเหตุ: นี่คือวิธีเบสิค แต่เดี๋ยวเราจะไปดูวิธีที่โปรขึ้นในหัวข้อ TanStack Query)_

---

## 5. Form & Validation (จัดการฟอร์มระดับโปร)

ใน Vue คุณอาจจะชินกับ `v-model` และ `VeeValidate` แต่ใน React การทำ Controlled Form เองทั้งหมดจะเหนื่อยมาก (ต้องสร้าง State ทุกช่อง) เราจึงนิยมใช้ไลบรารี **React Hook Form** (มักใช้คู่กับ Zod สำหรับ Validation)

```bash
npm install react-hook-form
```

```tsx
import { useForm } from "react-hook-form";

interface FormData {
  username: string;
  age: number;
}

export default function RegisterForm() {
  // register: ใช้ผูก input เข้ากับฟอร์ม (แทน v-model)
  // handleSubmit: จัดการเมื่อกด submit
  // errors: เก็บข้อความแจ้งเตือน
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("Form Data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <input
          {...register("username", { required: "กรุณากรอกชื่อผู้ใช้" })}
          placeholder="Username"
        />
        {errors.username && (
          <p style={{ color: "red" }}>{errors.username.message}</p>
        )}
      </div>

      <div>
        <input
          type="number"
          {...register("age", {
            min: { value: 18, message: "ต้องอายุ 18 ขึ้นไป" },
          })}
          placeholder="Age"
        />
        {errors.age && <p style={{ color: "red" }}>{errors.age.message}</p>}
      </div>

      <button type="submit">Register</button>
    </form>
  );
}
```

---

## 6. Global Store (State Management)

ถ้าใน Vue คุณใช้ **Vuex** หรือ **Pinia** เพื่อแชร์ข้อมูลข้าม Component (Global State) ในโลก React มีทั้ง Zustand, Jotai, Redux Toolkit ฯลฯ — ตัวอย่างในโปรเจกต์นี้ใช้ **[Jotai](https://jotai.org)** แบบสร้าง **store** เองแล้วส่งเข้า `Provider` (ดู [Store — Jotai](https://jotai.org/docs/core/store))

```bash
npm install jotai
```

**สร้าง store + atom (store/bearStore.ts)**

```tsx
import { atom, createStore } from "jotai";

export const bearStore = createStore();
export const bearsAtom = atom(0);
```

**หุ้ม Provider ที่ต้นไม้ (เช่น Workshop102Root)**

```tsx
import { Provider } from "jotai";
import { bearStore } from "./store/bearStore";

export default function Root() {
  return (
    <Provider store={bearStore}>
      <App />
    </Provider>
  );
}
```

**การเรียกใช้งานใน Component**

```tsx
import { useAtom } from "jotai";
import { bearsAtom } from "./store/bearStore";

export default function BearCounter() {
  const [bears, setBears] = useAtom(bearsAtom);

  return (
    <div>
      <h1>จำนวนหมี: {bears}</h1>
      <button onClick={() => setBears((n) => n + 1)}>เพิ่มหมี</button>
      <button onClick={() => setBears(0)}>ลบหมด</button>
    </div>
  );
}
```

นอก React ยังใช้ `bearStore.get(bearsAtom)` / `bearStore.set(bearsAtom, 1)` / `bearStore.sub(bearsAtom, ...)` ได้ตามเอกสาร Store

---

## 7. TanStack Query (หมดยุคของการใช้ `useEffect` ดึง API)

การใช้ `useEffect` + `useState` ดึงข้อมูล (ในหัวข้อที่ 4) มีปัญหาเยอะมาก (เช่น ข้อมูลเก่า, ไม่มี Cache, ไม่ Retry) ใน React ยุคใหม่สำหรับการจัดการ Server State เราใช้ **TanStack Query (React Query)** เสมอ!

```bash
npm install @tanstack/react-query
```

```tsx
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

// ฟังก์ชันดึงข้อมูลธรรมดา
const fetchTodos = async () => {
  const { data } = await axios.get(
    "https://jsonplaceholder.typicode.com/todos",
  );
  return data;
};

export default function TodoList() {
  // useQuery จัดการ loading, error, caching ให้หมด!
  const {
    data: todos,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["todos"], // ชื่อ Cache (คล้ายๆ key)
    queryFn: fetchTodos, // ฟังก์ชันดึงข้อมูล
  });

  if (isLoading) return <span>กำลังโหลดข้อมูล...</span>;
  if (isError) return <span>เกิดข้อผิดพลาด: {error.message}</span>;

  return (
    <ul>
      {todos.map((todo: any) => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  );
}
```

_Note: ต้องมีการหุ้ม `<QueryClientProvider>` ที่ระดับ `main.tsx` ก่อนใช้งาน (คล้ายๆ การใส่ Store Provider)_

---
