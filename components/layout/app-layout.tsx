import { Footer } from "./footer"
import { Navbar } from "./navbar"

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex flex-col">

      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6">
        {children}
      </main>
      <Footer/>

    </div>
  )
}