import type { Metadata } from 'next'
import './globals.css'
import { Header, Footer } from '@/components/layouts'
import { Providers } from '@/components/Providers'

export const metadata: Metadata = {
  title: 'Yimate - 留学生租房与室友匹配平台',
  description: '专为留学生打造的租房与室友匹配平台，帮助您找到理想的房源和志同道合的室友',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen flex flex-col">
        <Providers>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
