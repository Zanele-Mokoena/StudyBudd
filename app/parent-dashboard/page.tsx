"use client";

export default function ParentDashboard() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-semibold mb-4">Parent Dashboard</h2>
      <div className="mb-4">Multi-child switch, approvals, token history & transfers will be shown here.</div>
      <button className="bg-green-600 text-white px-4 py-2 rounded">Approve Rewards</button>
    </div>
  );
}