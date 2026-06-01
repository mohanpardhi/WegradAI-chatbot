import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'WeGrad AI — Your Personal Career Counselor',
  description: 'AI-powered career guidance for Indian engineering students. Get instant answers on placements, DSA, resumes, and more.',
  keywords: 'AI chatbot, career counselor, engineering students, placement prep, DSA, India',
  openGraph: {
    title: 'WeGrad AI Career Counselor',
    description: 'AI-powered career guidance for Indian engineering students',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
