import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <p className="text-xs text-zinc-600 uppercase tracking-widest mb-4">404</p>
      <h1 className="text-4xl font-bold mb-4">페이지를 찾을 수 없습니다</h1>
      <Link href="/" className="text-sm text-zinc-500 hover:text-white transition-colors">
        ← 홈으로
      </Link>
    </div>
  );
}
