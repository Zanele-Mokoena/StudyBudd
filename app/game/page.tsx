"use client";

export default function Game() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-semibold mb-4">Game Screen</h2>
      <p className="mb-4">Interactive subject-based game will appear here.</p>
      <button className="bg-green-600 text-white px-4 py-2 rounded">Submit Answer</button>
    </div>
  );
}