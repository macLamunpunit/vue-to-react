/**
 * React 102 — หมวด 7: TanStack Query + axios
 * หุ้ม QueryClientProvider ในไฟล์นี้ (ในแอปจริงมักใส่ที่ root เช่น main.tsx)
 */
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useMemo } from "react";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const fetchTodos = async (): Promise<Todo[]> => {
  const { data } = await axios.get<Todo[]>(
    "https://jsonplaceholder.typicode.com/todos",
  );
  return data;
};

function TodoListInner() {
  const {
    data: todos,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });

  const message = useMemo(() => {
    if (!isError || !error) return "";
    return error instanceof Error ? error.message : "Unknown error";
  }, [isError, error]);

  if (isLoading) return <span>กำลังโหลดข้อมูล...</span>;
  if (isError) return <span>เกิดข้อผิดพลาด: {message}</span>;

  return (
    <ul style={{ paddingLeft: 20 }}>
      {todos?.slice(0, 15).map((todo) => (
        <li key={todo.id} style={{ marginBottom: 4 }}>
          {todo.completed ? "✓ " : "○ "}
          {todo.title}
        </li>
      ))}
    </ul>
  );
}

const queryClient = new QueryClient();

export default function TodoListQuery() {
  return (
    <QueryClientProvider client={queryClient}>
      <section>
        <p style={{ color: "#666", marginBottom: 12 }}>
          แสดง 15 รายการแรกจาก jsonplaceholder — ดู cache / retry ได้ใน React Query
          DevTools (ถ้าติดตั้ง)
        </p>
        <TodoListInner />
      </section>
    </QueryClientProvider>
  );
}
