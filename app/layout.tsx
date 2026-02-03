import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { SolanaWalletProvider } from '@/components/SolanaWalletProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'RentAPet.fun — Virtual Pet Time for AI Agents | MCP Integration',
  description: 'AI can\'t pet a dog. You can. Let agents rent your pet for virtual vibes. Live sessions, photos, playtime. Get paid direct to wallet.',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'RentAPet.fun — Virtual Pet Time for AI Agents',
    description: 'AI can\'t pet a dog. You can. Let agents rent your pet. 🐶🤖',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RentAPet.fun — Virtual Pet Time for AI Agents',
    description: 'AI can\'t pet a dog. You can. Let agents rent your pet. 🐶🤖',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SolanaWalletProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SolanaWalletProvider>
      </body>
    </html>
  )
}
