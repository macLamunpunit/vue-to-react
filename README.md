# Vue 2 to React 101 🚀

**A Crash Course for Vue Developers**
_(เวลาเรียน: 3 ชั่วโมง)_

---

## 🎯 Agenda (กำหนดการ)

1. **Mindset Shift:** ความต่างของวิธีคิดระหว่าง Vue และ React
2. **Component & JSX:** จาก `<template>` สู่ JavaScript ล้วนๆ
3. **State & Props:** การจัดการข้อมูล (`data()` vs `useState`)
4. **Computed & Watch:** การสังเกตข้อมูล (`useMemo`, `useEffect`)
5. **Lifecycle:** เกิด แก่ เจ็บ ตาย ของ Component
6. **Directives & Events:** `v-if`, `v-for`, `v-model` ในโลก React
7. **Ecosystem:** เทียบเครื่องมือที่ใช้คู่กัน (Router, Store)

---

## 🧠 1. Mindset Shift (ปรับวิธีคิด)

| Vue 2 (Options API)                                                  | React (Functional Component)                                                    |
| :------------------------------------------------------------------- | :------------------------------------------------------------------------------ |
| **Separation of Concerns:** แยก HTML, CSS, JS ออกจากกันในไฟล์ `.vue` | **All in JS:** รวม HTML ไว้ใน JS ผ่าน JSX (UI คือผลลัพธ์ของฟังก์ชัน)            |
| **Two-way Binding:** `v-model` ผูกข้อมูลสองทางอัตโนมัติ              | **One-way Data Flow:** ข้อมูลไหลทางเดียว ต้องจัดการอัปเดตด้วยตัวเอง             |
| **Reactivity:** สังเกตการเปลี่ยนแปลงแบบอัตโนมัติ (Magic)             | **Immutability:** ห้ามแก้ไข State ตรงๆ ต้องเปลี่ยนผ่าน Setter function เท่านั้น |
| **Options Object:** `data`, `methods`, `computed`, `watch`           | **Hooks:** `useState`, `useEffect`, `useMemo`                                   |

---

## 🏗 2. Component Structure

**Vue 2 (SFC)**

```vue
<template>
  <div>
    <h1>{{ title }}</h1>
  </div>
</template>

<script>
export default {
  data() {
    return { title: "Hello Vue" };
  },
};
</script>
```

**React (JSX)**

```jsx
import { useState } from "react";

export default function HelloComponent() {
  const [title, setTitle] = useState("Hello React");

  return (
    <div>
      <h1>{title}</h1>
    </div>
  );
}
```

---

## 📦 3. State: `data()` vs `useState`

ใน React เราใช้ Hook ที่ชื่อว่า `useState` ในการเก็บข้อมูล

**Vue 2**

```javascript
data() {
  return { count: 0 }
},
methods: {
  increment() {
    this.count++; // Mutate ตรงๆ
  }
}
```

**React**

```jsx
const [count, setCount] = useState(0);

const increment = () => {
  setCount(count + 1); // ใช้ Setter function เท่านั้น
};
```

---

## 🎁 4. Props: การส่งข้อมูล

คล้ายกันมาก แต่ React รับ Props เข้ามาเป็น Argument ของฟังก์ชันเลย

**Vue 2**

```vue
<template>
  <p>{{ message }}</p>
</template>
<script>
export default {
  props: ["message"],
};
</script>
```

**React**

```jsx
// นิยมใช้ Destructuring รับ props
export default function ChildComponent({ message }) {
  return <p>{message}</p>;
}
```

---

## 🧮 5. Computed Properties

React ไม่มี `computed` แต่เราสามารถประกาศตัวแปรธรรมดา หรือใช้ `useMemo` ถ้าคำนวณหนักๆ

**Vue 2**

```javascript
computed: {
  fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
}
```

**React**

```jsx
// วิธีปกติ (ดีที่สุดในส่วนใหญ่)
const fullName = `${firstName} ${lastName}`;

// วิธี useMemo (ใช้เมื่อฟังก์ชันกินทรัพยากรเยอะ)
const fullName = useMemo(() => {
  return `${firstName} ${lastName}`;
}, [firstName, lastName]);
```

---

## 👁 6. Watchers: `watch` vs `useEffect`

`useEffect` ใน React ทำหน้าที่ครอบคลุมทั้ง `watch` และ Lifecycle

**Vue 2**

```javascript
watch: {
  searchQuery(newValue, oldValue) {
    this.fetchData(newValue);
  }
}
```

**React**

```jsx
useEffect(() => {
  // ทำงานทุกครั้งที่ searchQuery เปลี่ยนแปลง
  fetchData(searchQuery);
}, [searchQuery]); // Dependency Array คือตัวที่สั่งให้ทำงาน
```

---

## 🔄 7. Lifecycle Hooks

React รวม `mounted`, `updated`, `destroyed` ไว้ใน `useEffect`

**Vue 2**

```javascript
mounted() { console.log('Component Mounted'); },
beforeDestroy() { console.log('Cleanup!'); }
```

**React**

```jsx
useEffect(() => {
  console.log("Component Mounted"); // ทำงานตอน Mount

  return () => {
    console.log("Cleanup!"); // ทำงานตอน Unmount (Destroy)
  };
}, []); // Array ว่าง = ทำงานครั้งเดียวตอนสร้าง
```

---

## 🔀 8. Conditional Rendering (`v-if`)

React ใช้ JavaScript ธรรมดา เช่น `&&` (if) หรือ Ternary Operator `? :` (if-else)

**Vue 2**

```vue
<div v-if="isLoggedIn">Welcome Back</div>
<div v-else>Please Login</div>
```

**React**

```jsx
{
  isLoggedIn ? <div>Welcome Back</div> : <div>Please Login</div>;
}

{
  /* หรือใช้ && กรณีไม่มี else */
}
{
  showWarning && <p>Warning!</p>;
}
```

---

## 📋 9. List Rendering (`v-for`)

React ใช้ `.map()` ของ JavaScript Array ตรงๆ (อย่าลืมใส่ `key` ด้วยล่ะ!)

**Vue 2**

```vue
<ul>
  <li v-for="item in items" :key="item.id">
    {{ item.name }}
  </li>
</ul>
```

**React**

```jsx
<ul>
  {items.map((item) => (
    <li key={item.id}>{item.name}</li>
  ))}
</ul>
```

---

## 🖱 10. Event Handling (`@click`)

React ใช้ CamelCase สำหรับ Event และส่งฟังก์ชันเข้าไปตรงๆ ไม่ใช่ String

**Vue 2**

```vue
<button @click="handleClick">Click Me</button>
<button @click="handleClick('Hello')">Click Me</button>
```

**React**

```jsx
<button onClick={handleClick}>Click Me</button>;

{
  /* ถ้าต้องส่ง Parameter ให้ใช้ Arrow Function ครอบ */
}
<button onClick={() => handleClick("Hello")}>Click Me</button>;
```

---

## 🔗 11. Two-way Binding (`v-model`)

React ไม่มี `v-model` ต้องจัดการ `value` และ `onChange` ด้วยตัวเอง (เรียกว่า Controlled Component)

**Vue 2**

```vue
<input v-model="username" />
```

**React**

```jsx
const [username, setUsername] = useState("");

<input value={username} onChange={(e) => setUsername(e.target.value)} />;
```

---

## 🌍 12. Ecosystem Mapping

ถ้าคุณเคยใช้ของเหล่านี้ใน Vue นี่คือสิ่งเทียบเท่าใน React:

| Vue Ecosystem           | React Ecosystem                                    |
| :---------------------- | :------------------------------------------------- |
| **Vue Router**          | **React Router** (หรือใช้ Framework อย่าง Next.js) |
| **Vuex / Pinia**        | **Redux Toolkit / Zustand / Jotai**                |
| **Nuxt.js**             | **Next.js / Remix**                                |
| **Vite** (Vue CLI เดิม) | **Vite** (CRA เลิกใช้แล้ว)                         |
| **Slot**                | **children** (prop พิเศษใน React)                  |
| **Provide / Inject**    | **Context API**                                    |

---
