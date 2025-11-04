import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Estrategia de visibilidad digital',
  description: 'Prepara tu base de conocimiento para que la IA lo recomiende',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
