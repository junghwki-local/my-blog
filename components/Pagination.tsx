import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

export default function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className="flex items-center justify-center gap-3 mt-16">
      {currentPage > 1 && (
        <Link
          href={`${basePath}?page=${currentPage - 1}`}
          className="text-sm text-zinc-500 hover:text-white transition-colors"
        >
          ← PREV
        </Link>
      )}
      <div className="flex items-center gap-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <Link
            key={page}
            href={`${basePath}?page=${page}`}
            className={`w-8 h-8 flex items-center justify-center text-sm transition-colors ${
              page === currentPage
                ? "bg-white text-black"
                : "text-zinc-500 hover:text-white"
            }`}
          >
            {page}
          </Link>
        ))}
      </div>
      {currentPage < totalPages && (
        <Link
          href={`${basePath}?page=${currentPage + 1}`}
          className="text-sm text-zinc-500 hover:text-white transition-colors"
        >
          NEXT →
        </Link>
      )}
    </nav>
  );
}
