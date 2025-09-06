"use client";

export default function ChildDashboard() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-semibold mb-4">Child Dashboard</h2>
      <div className="mb-4">Progress, streaks, badges, tokens will be shown here.</div>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">View Rewards</button>
    </div>
  );
}