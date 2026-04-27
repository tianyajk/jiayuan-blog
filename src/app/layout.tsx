import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "嘉源的生活空间",
  description: "记录生活点滴，分享美好时刻",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        {/* Header */}
        <header className="border-b border-border bg-background/95 sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <nav className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-semibold tracking-tight">
              嘉源的生活空间
            </Link>
            <div className="flex gap-6 text-sm">
              <Link href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
                文章
              </Link>
              <Link href="/gallery" className="text-muted-foreground hover:text-foreground transition-colors">
                相册
              </Link>
              <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                关于
              </Link>
            </div>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-border py-8 mt-16">
          <div className="max-w-4xl mx-auto px-6 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} 嘉源的生活空间. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
