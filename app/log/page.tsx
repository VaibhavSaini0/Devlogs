"use client";

import { useQuery } from "@tanstack/react-query";

async function fetchEntries() {
  const res = await fetch("/api/entries");
  return res.json();
}

export default function LogPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["entries"],
    queryFn: fetchEntries,
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Learning Log</h1>

      {data.map((entry: any) => (
        <div key={entry.id} className="border p-4 rounded">
          <h2 className="font-semibold">{entry.title}</h2>
          <p className="text-sm text-gray-500">{entry.date}</p>
          <p>{entry.body.slice(0, 120)}...</p>
        </div>
      ))}
    </div>
  );
}