import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PDL — Programa de Desenvolvimento de Liderança | HGS Academy',
  description: 'Desenvolva líderes capazes de organizar pessoas, tomar decisões e sustentar resultados. Programa personalizado para a realidade da sua empresa.',
  icons: {
    icon: '/hgs-academy-logo.png',
    apple: '/hgs-academy-logo.png',
  },
  openGraph: {
    title: 'PDL — Programa de Desenvolvimento de Liderança | HGS Academy',
    description: 'Desenvolva líderes capazes de organizar pessoas, tomar decisões e sustentar resultados.',
    type: 'website',
    images: ['/hgs-academy-logo.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${poppins.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
