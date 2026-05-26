import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Seleção FESF-SUS 2026',
  description: 'Aplicação Full Stack desenvolvida para o processo seletivo da FESF-SUS - Desenvolvedor Full Stack Python React Júnior',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
