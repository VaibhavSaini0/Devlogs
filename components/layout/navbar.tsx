"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BookOpen,
  FolderKanban,
  Bookmark,
  LayoutDashboard,
  Terminal,
} from "lucide-react"

const links = [
  { href: "/log", label: "Log", icon: BookOpen },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/resources", label: "Resources", icon: Bookmark },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
      <div className="flex h-14 items-center gap-6 max-w-5xl mx-auto w-full px-4">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-mono font-bold text-lg"
        >
          <Terminal className="h-5 w-5 text-primary" />
          <span>DevLog</span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-1 ml-auto">
          {links.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href)

            return (
              <Link
                key={href}
                href={href}
                className={`nav-link flex items-center gap-1.5 ${
                  active ? "nav-link-active" : ""
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            )
          })}
        </nav>

      </div>
    </header>
  )
}