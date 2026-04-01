import { getCategoryBySlug, getPostsByCategory } from "@/lib/wordpress";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PostCard from "@/components/PostCard";
import Pagination from "@/components/Pagination";
import PageTransition from "@/components/PageTransition";

export const dynamic = "force-dynamic";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Not Found" };
  return { title: `${category.name}` };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = await params;
  const { page } = await searchParams;
  const currentPage = Number(page ?? 1);

  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const { posts, totalPages } = await getPostsByCategory(category.id, currentPage, 9);

  return (
    <PageTransition>
      <div className="pt-20">
        <div className="mb-16">
          <p className="text-xs text-zinc-600 uppercase tracking-widest mb-3">Category</p>
          <h1 className="text-4xl font-bold tracking-tight">{category.name}</h1>
          <p className="text-sm text-zinc-600 mt-2">{category.count}개의 글</p>
        </div>

        {posts.length === 0 ? (
          <p className="text-zinc-600">이 카테고리에 게시글이 없습니다.</p>
        ) : (
          <div>
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}

        <Pagination currentPage={currentPage} totalPages={totalPages} basePath={`/category/${slug}`} />
      </div>
    </PageTransition>
  );
}
