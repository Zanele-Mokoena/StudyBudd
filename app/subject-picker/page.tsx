"use client";

export default function SubjectPicker() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-semibold mb-4">Select Age/Grade & Subject</h2>
      <select className="mb-4 px-4 py-2 rounded border">
        <option>Age 4–9</option>
        <option>Age 10–18</option>
      </select>
      <select className="mb-4 px-4 py-2 rounded border">
        <option>Math</option>
        <option>Languages</option>
        <option>Science</option>
      </select>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Start Game</button>
    </div>
  );
}