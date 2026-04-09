/**
 * React 102 — หมวด 5: React Hook Form (แพ็กเกจ react-hook-form)
 */
import { useForm } from "react-hook-form";

interface RegisterFormValues {
  username: string;
  age: number;
}

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>();

  const onSubmit = (data: RegisterFormValues) => {
    console.log("Form Data:", data);
    alert(`ส่งแล้ว: ${data.username}, อายุ ${data.age}`);
  };

  return (
    <section>
      <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: 320 }}>
        <div style={{ marginBottom: 12 }}>
          <input
            {...register("username", { required: "กรุณากรอกชื่อผู้ใช้" })}
            placeholder="Username"
            style={{ width: "100%", padding: 8, boxSizing: "border-box" }}
          />
          {errors.username && (
            <p style={{ color: "red", margin: "4px 0 0", fontSize: 14 }}>
              {errors.username.message}
            </p>
          )}
        </div>

        <div style={{ marginBottom: 12 }}>
          <input
            type="number"
            {...register("age", {
              valueAsNumber: true,
              min: { value: 18, message: "ต้องอายุ 18 ขึ้นไป" },
            })}
            placeholder="Age"
            style={{ width: "100%", padding: 8, boxSizing: "border-box" }}
          />
          {errors.age && (
            <p style={{ color: "red", margin: "4px 0 0", fontSize: 14 }}>
              {errors.age.message}
            </p>
          )}
        </div>

        <button type="submit">Register</button>
      </form>
    </section>
  );
}
