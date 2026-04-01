import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: { default: "My Blog", template: "%s | My Blog" },
  description: "WordPress Headless Blog powered by Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="dark">
      <body className="bg-black text-white min-h-screen cursor-none">
        <CustomCursor />
        <Header />
        <main className="max-w-4xl mx-auto px-6 py-16">{children}</main>
        <footer className="border-t border-zinc-900 mt-24">
          <div className="max-w-4xl mx-auto px-6 py-8 flex items-center justify-between text-xs text-zinc-600">
            <span>Seoul, Korea</span>
            <span>© {new Date().getFullYear()} My Blog</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
