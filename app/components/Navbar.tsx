import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex gap-6 p-4 border-b">
      <Link href="/log">Logs</Link>
      <Link href="/projects">Projects</Link>
      <Link href="/resources">Resources</Link>
      <Link href="/dashboard">Dashboard</Link>
    </nav>
  );
}