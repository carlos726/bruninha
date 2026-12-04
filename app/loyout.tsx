import type { Metadata, Viewport } from 'next'
import { DM_Sans, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const sans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-cormorant' })

export const metadata: Metadata = { title: 'Para Bruninha, meu amor', description: 'Uma pequena homenagem para uma grande história de amor.' }
export const viewport: Viewport = { themeColor: '#fffaf8' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" className="bg-background"><body className={`${sans.variable} ${serif.variable} font-sans antialiased`}>{children}</body></html>
}
