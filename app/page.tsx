"use client";
import { useRouter } from "next/navigation";

export default function Landing() {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <h1 className="text-4xl font-bold mb-4 text-blue-900">StudyBuddy</h1>
      <p className="mb-8 text-lg text-blue-700">Learning app for kids 4–18. Play games, earn onchain rewards, and track progress!</p>
      <button
        className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700"
        onClick={() => router.push("/auth")} 
      >
        Get Started
      </button>
    </div>
  );
}