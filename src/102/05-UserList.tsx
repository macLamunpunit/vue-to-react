/**
 * React 102 — หมวด 4: Basic API (useEffect + fetch)
 */
import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
}

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = (await res.json()) as User[];
        setUsers(data);
      } catch (error) {
        console.error("Error fetching data", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (isLoading) return <p>Loading...</p>;

  return (
    <section>
      <p style={{ color: "#666", marginBottom: 12 }}>
        แหล่งข้อมูล: jsonplaceholder.typicode.com/users
      </p>
      <ul style={{ paddingLeft: 20 }}>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </section>
  );
}
