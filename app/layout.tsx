"use client";
import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navLinks = [
    { href: "/articles", label: "Articles" },
    { href: "/articles/favorite", label: "Favorite" },
    { href: "/articles/create", label: "Create" },
    { href: "/profile/settings", label: "Settings" },
    { href: "/profile/security", label: "Security" },
  ];

  return (
    <html lang="en">
      <body className="bg-gray-900 text-gray-100 min-h-screen">
        <nav className="flex justify-center gap-6 bg-gray-800 text-sm font-medium py-4 shadow-md">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition ${
                  isActive
                    ? "text-green-400 underline font-semibold"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <main className="max-w-4xl mx-auto p-8">{children}</main>
      </body>
    </html>
  );
}
