import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'Shashank Tripathi — Power Electronics & Data Science',
  description: 'Undergraduate researcher at RGIPT + IIT Madras. Power electronics, model-free MPC, SiC/GaN gate drivers.',
  keywords: ['Power Electronics', 'Data Science', 'IIT Madras', 'RGIPT', 'Model-Free MPC', 'SiC GaN'],
  openGraph: {
    title: 'Shashank Tripathi',
    description: 'Dual-degree researcher pushing the boundaries of intelligent power systems.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Rajdhani:wght@300;400;500;600;700&family=Share+Tech+Mono&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
