import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GitHub Trends',
  description: 'Browse trending repositories on GitHub',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl">
          <main>{children}</main>
        </div>
      </body>
    </html>
  )
}
