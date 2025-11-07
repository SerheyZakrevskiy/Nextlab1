import "./globals.css";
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
        <nav>
          <Link href="/articles">віфвфівфів</Link>
        </nav>
        {children},
        
      </body>
    </html>
  );
}
