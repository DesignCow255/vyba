import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VYBA - Experience the City Differently',
  description: 'Discover the best places to eat, drink, and enjoy in your city',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-[#0A0A0A] text-white">
        <header className="sticky top-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-white/5">
          <div className="container-custom flex items-center justify-between h-14">
            <a href="/" className="text-xl font-semibold text-white tracking-tight hover:text-blue-400 transition-colors">
              VYBA
            </a>
            <nav className="flex items-center gap-6 text-sm">
              <a href="/" className="text-gray-400 hover:text-white transition-colors">Feed</a>
              <a href="/events" className="text-gray-400 hover:text-white transition-colors">Events</a>
              <a href="/business" className="text-gray-400 hover:text-white transition-colors">Dashboard</a>
              <a href="/history" className="text-gray-400 hover:text-white transition-colors hidden sm:inline">History</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
