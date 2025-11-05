import '../styles/globals.css'
import Providers from './providers'
import Link from 'next/link'

export const metadata = {
  title: 'TaskFlow Starter',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Providers>
          <nav className="bg-gray-100 p-4 flex gap-4">
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/tasks">Tasks</Link>
            <Link href="/users">Users </Link>
          </nav>
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  )
}