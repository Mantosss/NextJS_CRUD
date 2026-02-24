import "./globals.css"

export const metadata = {
  title: "Zustand CRUD Dark",
  description: "Modern CRUD App",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-zinc-900 via-black to-zinc-950 text-white min-h-screen">
        <div className="max-w-3xl mx-auto py-12 px-6">
          {children}
        </div>
      </body>
    </html>
  )
}