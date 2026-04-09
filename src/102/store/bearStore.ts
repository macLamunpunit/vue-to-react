/**
 * React 102 — หมวด 6: Jotai — createStore + atom
 *
 * `bearStore` ใช้ส่งเข้า `<Provider store={bearStore}>` ให้ลูกใช้ `useAtom` ร่วม store เดียวกัน
 * นอก React เรียก `bearStore.get(bearsAtom)` / `bearStore.set(bearsAtom, n)` / `bearStore.sub(...)` ได้
 *
 * @see https://jotai.org/docs/core/store
 */
import { atom, createStore } from "jotai";

export const bearStore = createStore();

export const bearsAtom = atom(0);
