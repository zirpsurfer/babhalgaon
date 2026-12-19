import type { Metadata, Viewport } from 'next'
import { Inter, Noto_Sans_Devanagari } from 'next/font/google'
import { LanguageProvider } from '@/components/village-site'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const noto = Noto_Sans_Devanagari({ subsets: ['devanagari'], variable: '--font-devanagari' })
export const metadata: Metadata = { title: 'ग्रामपंचायत बाभळगांव | Gram Panchayat Babhalgaon', description: 'Gram Panchayat Babhalgaon, Dharashiv district, Maharashtra.', other: { google: 'notranslate' } }
export const viewport: Viewport = { themeColor: '#1c5137' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="mr" translate="no" className={`bg-background ${inter.variable} ${noto.variable}`}><body className="font-sans antialiased"><LanguageProvider>{children}</LanguageProvider></body></html>
}
