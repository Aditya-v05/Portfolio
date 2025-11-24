import type { Metadata } from 'next'
import { Oswald, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import CustomCursor from '@/components/cursor/CustomCursor'
import SystemBoot from '@/components/preloader/SystemBoot'
import TopBar from '@/components/hud/TopBar'
import BottomBar from '@/components/hud/BottomBar'
import CRTEffect from '@/components/ui/CRTEffect'
import CommandTerminal from '@/components/terminal/CommandTerminal'

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-oswald',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "V Aditya | The Operator's Terminal",
  description: 'Backend Developer - Portfolio & Mission Archive',
  keywords: ['Backend Developer', 'Portfolio', 'V Aditya', 'Web Development'],
  authors: [{ name: 'V Aditya' }],
  openGraph: {
    title: "V Aditya | The Operator's Terminal",
    description: 'Backend Developer - Portfolio & Mission Archive',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${oswald.variable} ${jetbrainsMono.variable}`}>
      <body>
        {/* Custom Cursor */}
        <CustomCursor />

        {/* CRT Monitor Effect */}
        <CRTEffect enabled={true} intensity="medium" />

        {/* System Boot Preloader */}
        <SystemBoot />

        {/* Interactive Terminal */}
        <CommandTerminal />

        {/* HUD Navigation */}
        <TopBar />
        <BottomBar />

        {/* Main Content */}
        <main className="min-h-screen pt-20 pb-24">
          {children}
        </main>
      </body>
    </html>
  )
}
