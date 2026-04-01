import Link from "next/link";
import { getCategories } from "@/lib/wordpress";

export default async function Header() {
  const categories = await getCategories().catch(() => []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
      <div className="max-w-4xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="text-white font-bold text-lg tracking-tight hover:opacity-70 transition-opacity">
          ✦ My Blog
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/" className="text-white text-sm hover:underline underline-offset-4 decoration-1 transition-all">
            HOME
          </Link>
          {categories.slice(0, 4).map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="text-white text-sm hover:underline underline-offset-4 decoration-1 transition-all"
            >
              {cat.name.toUpperCase()}
            </Link>
          ))}
          <Link
            href="/write"
            className="text-white text-sm border border-white px-3 py-1 hover:bg-white hover:text-black transition-colors"
          >
            WRITE
          </Link>
        </nav>
      </div>
    </header>
  );
}
