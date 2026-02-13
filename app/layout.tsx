import type { Metadata, Viewport } from 'next'
import { Dancing_Script, Quicksand } from 'next/font/google'

import './globals.css'

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-serif',
})

const quicksand = Quicksand({
  subsets: ['latin'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'Le Oui Silencieux',
  description: 'Un jeu romantique et taquin...',
}

export const viewport: Viewport = {
  themeColor: '#e84979',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body
        className={`${dancingScript.variable} ${quicksand.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
