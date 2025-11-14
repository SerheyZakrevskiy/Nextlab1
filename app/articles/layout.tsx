import Link from "next/link"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
      >
        <nav className="flex justify-center space-x-6 bg-gray-800 text-sm font-medium py-4 shadow-md rounded-b-lg">
          <Link href="/articles/favorite">Favorite</Link>
          <Link href="/articles/create">Create</Link>
          
        </nav>
        {children},
        
      </body>
    </html>
  );
}