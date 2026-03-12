"use client";

import { useQuery } from "@tanstack/react-query";

async function fetchProjects() {
  const res = await fetch("/api/projects");
  return res.json();
}

export default function ProjectsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6 grid grid-cols-3 gap-4">
      {data.map((project: any) => (
        <div key={project.id} className="border p-4 rounded">
          <h2 className="font-bold">{project.name}</h2>
          <p>{project.description}</p>
          <p className="text-sm">{project.status}</p>
        </div>
      ))}
    </div>
  );
}