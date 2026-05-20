import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Team Async Communication Analyzer',
  description: 'Optimize team communication across time zones. Analyze Slack/Teams messages, identify bottlenecks, and find optimal meeting times.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="426b5cd4-b762-479d-9518-b9b1f6cf6c43"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
