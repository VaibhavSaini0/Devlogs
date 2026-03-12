import type { Metadata } from "next"
import "./globals.css"

import { AppLayout } from "../components/layout/app-layout"
import { QueryProvider } from "../components/providers/query-provider"
import { Toaster } from "sonner"

export const metadata: Metadata = {
  title: "DevLog",
  description: "A developer learning journal and project tracker",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans antialiased">

        <QueryProvider>

          <AppLayout>
            {children}
          </AppLayout>

          <Toaster richColors position="top-right" />

        </QueryProvider>

      </body>
    </html>
  )
}