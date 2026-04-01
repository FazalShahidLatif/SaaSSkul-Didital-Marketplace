import '../styles/globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'SaaSSkul-Didital Marketplace-Didital Marketplace - Master Digital Products & Tools',
  description: 'The ultimate marketplace and learning hub for SaaS developers and digital creators. Buy, sell, and learn with SaaSSkul-Didital Marketplace-Didital Marketplace.',
  keywords: 'SaaS, Digital Products, Ecommerce, AI Tools, Developer Resources',
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  themeColor: '#0f172a',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  )
}
