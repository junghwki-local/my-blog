"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface Category {
  id: number;
  name: string;
}

export default function WritePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [status, setStatus] = useState<"publish" | "draft">("publish");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_WORDPRESS_URL}/wp-json/wp/v2/categories?per_page=100`)
      .then((r) => r.json())
      .then((data) => setCategories(data))
      .catch(() => {});
  }, []);

  function toggleCategory(id: number) {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, categoryIds: selectedCategories, status }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "오류가 발생했습니다.");
        return;
      }

      router.push(status === "publish" ? `/posts/${data.slug}` : "/");
    } catch {
      setError("네트워크 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto pt-20">
      <div className="mb-12">
        <p className="text-xs text-zinc-600 uppercase tracking-widest mb-3">Write</p>
        <h1 className="text-4xl font-bold tracking-tight">새 글 작성</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="제목"
            className="w-full bg-transparent border-b border-zinc-800 pb-3 text-2xl font-semibold placeholder:text-zinc-700 focus:outline-none focus:border-white transition-colors"
          />
        </div>

        <div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows={16}
            placeholder="내용을 입력하세요..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded p-4 text-sm text-gray-300 placeholder:text-zinc-700 focus:outline-none focus:border-zinc-600 resize-y font-mono transition-colors"
          />
          <p className="text-xs text-zinc-700 mt-1">HTML 태그 사용 가능</p>
        </div>

        {categories.length > 0 && (
          <div>
            <p className="text-xs text-zinc-600 uppercase tracking-widest mb-3">카테고리</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleCategory(cat.id)}
                  className={`px-3 py-1 text-xs border transition-colors ${
                    selectedCategories.includes(cat.id)
                      ? "border-white text-white bg-white text-black"
                      : "border-zinc-800 text-zinc-500 hover:border-zinc-600 hover:text-white"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="text-xs text-zinc-600 uppercase tracking-widest mb-3">상태</p>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer text-sm">
              <input type="radio" name="status" value="publish" checked={status === "publish"} onChange={() => setStatus("publish")} className="accent-white" />
              <span>바로 발행</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-sm">
              <input type="radio" name="status" value="draft" checked={status === "draft"} onChange={() => setStatus("draft")} className="accent-white" />
              <span className="text-zinc-400">임시저장</span>
            </label>
          </div>
        </div>

        {error && (
          <p className="text-sm text-red-500 border border-red-900 bg-red-950 px-4 py-2">{error}</p>
        )}

        <div className="flex gap-4 pt-4 border-t border-zinc-900">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-white text-black text-sm font-semibold hover:opacity-80 disabled:opacity-30 transition-opacity"
          >
            {loading ? "발행 중..." : status === "publish" ? "발행하기" : "임시저장"}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-2 border border-zinc-800 text-sm text-zinc-500 hover:text-white hover:border-zinc-600 transition-colors"
          >
            취소
          </button>
        </div>
      </form>
    </div>
  );
}
