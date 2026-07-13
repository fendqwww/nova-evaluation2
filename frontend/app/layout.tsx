// ============================================================
// app/layout.tsx — корневой layout всего приложения
// Здесь: шрифты, метаданные, глобальные стили
// ============================================================

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// Подключаем шрифт Inter с поддержкой кириллицы и латиницы
const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-inter',
})

// Метаданные для всего приложения
export const metadata: Metadata = {
  title: {
    default: 'Nova Evaluation',
    template: '%s | Nova Evaluation',
  },
  description: 'Операционная система для управления жизнью. Цели, привычки, заметки и AI-ассистент в одном месте.',
  keywords: ['life os', 'цели', 'привычки', 'продуктивность', 'nova', 'evaluation'],
  authors: [{ name: 'Nova Team' }],
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
  themeColor: '#0a0a0f',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className="dark">
      <body className={`${inter.variable} ${inter.className} bg-[#0a0a0f] text-white antialiased min-h-screen`}>
        {children}
      </body>
    </html>
  )
}