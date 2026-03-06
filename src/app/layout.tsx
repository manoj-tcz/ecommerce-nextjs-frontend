import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { CartBadgeLink } from "@/components/cart-badge-link";
import { CartProvider } from "@/context/cart-context";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ecommerce Next.js Frontend",
  description: "20-page unique ecommerce website built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const year = new Date().getFullYear();

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <CartProvider>
          <div className="min-h-screen bg-slate-50 text-slate-900">
            <header className="border-b border-slate-200 bg-white">
              <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
                <Link href="/" className="text-lg font-bold tracking-tight text-slate-900">
                  ShopVerse
                </Link>
                <nav className="flex items-center gap-5 text-sm font-medium text-slate-700">
                  <Link href="/shop" className="hover:text-slate-900">
                    Shop
                  </Link>
                  <Link href="/new-arrivals" className="hover:text-slate-900">
                    New Arrivals
                  </Link>
                  <CartBadgeLink />
                  <Link href="/contact" className="hover:text-slate-900">
                    Contact
                  </Link>
                  <Link href="/food-blog" className="hover:text-slate-900">
                    Food Blog
                  </Link>
                  <Link href="/dashboard" className="hover:text-slate-900">
                    Dashboard
                  </Link>
                </nav>
              </div>
            </header>

            {children}

            <footer className="mt-12 border-t border-slate-200 bg-white">
              <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
                <p>© {year} ShopVerse. All rights reserved.</p>
                <div className="flex items-center gap-4">
                  <Link href="/about" className="hover:text-slate-900">
                    About
                  </Link>
                  <Link href="/faq" className="hover:text-slate-900">
                    FAQ
                  </Link>
                  <Link href="/track-order" className="hover:text-slate-900">
                    Track Order
                  </Link>
                </div>
              </div>
            </footer>
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
