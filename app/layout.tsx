import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = { title: 'Adriane & Maicon | Plano de vida', description: 'Planejamento pessoal, acadêmico, profissional, financeiro e empresarial.' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>
}
