"use client";
import { useRouter } from "next/navigation";

export default function RoleSelect() {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-semibold mb-4">Who are you?</h2>
      <button
        className="bg-green-500 text-white px-4 py-2 rounded mb-2"
        onClick={() => router.push("/parent-dashboard")}
      >Parent</button>
      <button
        className="bg-yellow-500 text-white px-4 py-2 rounded"
        onClick={() => router.push("/child-dashboard")}
      >Child</button>
    </div>
  );
}