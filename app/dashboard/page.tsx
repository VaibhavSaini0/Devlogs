"use client";

import { useQuery } from "@tanstack/react-query";

async function fetchStats() {
  const res = await fetch("/api/dashboard");
  return res.json();
}

export default function Dashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard"],
    queryFn: fetchStats,
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6 grid grid-cols-3 gap-6">
      <div className="border p-4">
        <h3>Total Entries</h3>
        <p>{data.totalEntries}</p>
      </div>

      <div className="border p-4">
        <h3>Total Projects</h3>
        <p>{data.totalProjects}</p>
      </div>

      <div className="border p-4">
        <h3>Total Resources</h3>
        <p>{data.totalResources}</p>
      </div>
    </div>
  );
}