import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'Zeroloop — AI Workflow Automation for $1/month',
  description:
    'Build AI workflows no one else can. Drag, drop, connect. $1/month unlimited. Features: Workflow Immune System, Time-Travel Debugger, Adversarial Debate Nodes.',
  openGraph: {
    title: 'Zeroloop',
    description: 'AI workflow automation. $1/month. Unlimited everything.',
    url: 'https://zeroloop.io',
    siteName: 'Zeroloop',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans bg-bg-base antialiased`}>
        {children}
      </body>
    </html>
  )
}
