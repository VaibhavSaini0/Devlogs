"use client";

import { useQuery } from "@tanstack/react-query";

async function fetchResources() {
  const res = await fetch("/api/resources");
  return res.json();
}

export default function ResourcesPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["resources"],
    queryFn: fetchResources,
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6 space-y-4">
      {data.map((resource: any) => (
        <div key={resource.id} className="border p-4 rounded">
          <h2>{resource.title}</h2>
          <a href={resource.url} className="text-blue-500">
            {resource.url}
          </a>
        </div>
      ))}
    </div>
  );
}