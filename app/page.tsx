"use client"

import Link from "next/link"
import { useQuery } from "@tanstack/react-query"

import { fetchEntries } from "@/lib/api"

import { EntryCard } from "@/components/entries/entry-card"

import { Button } from "@/components/ui/button"

import {
  BookOpen,
  FolderKanban,
  Bookmark,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react"

export default function HomePage() {

  const { data: entries } = useQuery({
    queryKey: ["entries"],
    queryFn: fetchEntries,
  })

  return (
    <div className="space-y-12">

      {/* HERO */}
      <section className="text-center py-12">

        <h1 className="text-4xl font-bold font-mono mb-4">
          DevLog
        </h1>

        <p className="text-muted-foreground max-w-xl mx-auto">
          Track your developer journey, document what you learn,
          manage projects, and build your personal knowledge base.
        </p>

        <div className="flex justify-center gap-4 mt-6">
          <Link href="/log">
            <Button>
              Start Logging
            </Button>
          </Link>

          <Link href="/dashboard">
            <Button variant="outline">
              View Dashboard
            </Button>
          </Link>
        </div>

      </section>


      {/* NAVIGATION CARDS */}
      <section>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

          <NavCard
            title="Learning Log"
            description="Document what you learn every day"
            href="/log"
            icon={BookOpen}
          />

          <NavCard
            title="Projects"
            description="Track your side projects"
            href="/projects"
            icon={FolderKanban}
          />

          <NavCard
            title="Resources"
            description="Save useful articles and tutorials"
            href="/resources"
            icon={Bookmark}
          />

          <NavCard
            title="Dashboard"
            description="See your learning analytics"
            href="/dashboard"
            icon={LayoutDashboard}
          />

        </div>

      </section>


      {/* RECENT ENTRIES */}
      <section>

        <div className="flex items-center justify-between mb-4">

          <h2 className="text-xl font-semibold">
            Recent Learning Logs
          </h2>

          <Link
            href="/log"
            className="text-sm text-muted-foreground flex items-center gap-1 hover:text-foreground"
          >
            View all
            <ArrowRight size={14} />
          </Link>

        </div>

        {!entries?.length ? (

          <p className="text-muted-foreground text-center py-8">
            No entries yet. Start logging your learning journey!
          </p>

        ) : (

          <div className="grid gap-4 md:grid-cols-2">

            {entries.slice(0, 4).map((entry: any) => (
              <EntryCard
                key={entry.id}
                id={entry.id}
                title={entry.title}
                body={entry.body}
                date={entry.date}
                tags={entry.tags ?? []}
              />
            ))}

          </div>

        )}

      </section>


      {/* FEATURES */}
      <section className="grid gap-6 md:grid-cols-3">

        <Feature
          title="Track Your Learning"
          description="Write daily logs of what you learned while coding."
        />

        <Feature
          title="Manage Projects"
          description="Organize your personal and professional projects."
        />

        <Feature
          title="Build Knowledge Base"
          description="Bookmark useful articles, videos, and docs."
        />

      </section>

    </div>
  )
}


/* NAVIGATION CARD */

function NavCard({
  title,
  description,
  href,
  icon: Icon,
}: any) {

  return (
    <Link
      href={href}
      className="border rounded-lg bg-card p-6 hover:border-primary/40 transition-colors"
    >

      <Icon className="h-6 w-6 text-primary mb-3" />

      <h3 className="font-semibold mb-1">
        {title}
      </h3>

      <p className="text-sm text-muted-foreground">
        {description}
      </p>

    </Link>
  )
}


/* FEATURE CARD */

function Feature({
  title,
  description,
}: any) {

  return (
    <div className="border rounded-lg bg-card p-6">

      <h3 className="font-semibold mb-2">
        {title}
      </h3>

      <p className="text-sm text-muted-foreground">
        {description}
      </p>

    </div>
  )
}