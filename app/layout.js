
import './globals.css'

export const metadata = {
  title: 'Job Board',
  description: 'Find your next job opportunity',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
