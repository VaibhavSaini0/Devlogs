import Link from "next/link"
import { Github, ExternalLink } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t mx-auto min-w-5xl mt-16 bg-background">
      <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">

        {/* Left */}
        <p>
          © {new Date().getFullYear()} DevLog — Track your developer journey.
        </p>

        {/* Right Links */}
        <div className="flex items-center gap-4">

          <Link
            href="/dashboard"
            className="hover:text-foreground transition"
          >
            Dashboard
          </Link>

          <Link
            href="/projects"
            className="hover:text-foreground transition"
          >
            Projects
          </Link>

          <Link
            href="/resources"
            className="hover:text-foreground transition"
          >
            Resources
          </Link>

          <a
            href="https://github.com"
            target="_blank"
            className="flex items-center gap-1 hover:text-foreground transition"
          >
            <Github size={16} />
            GitHub
            <ExternalLink size={12} />
          </a>

        </div>
      </div>
    </footer>
  )
}