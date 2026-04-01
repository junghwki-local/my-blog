import { getPosts } from "@/lib/wordpress";
import PostCard from "@/components/PostCard";
import Pagination from "@/components/Pagination";
import PageTransition from "@/components/PageTransition";

export const dynamic = "force-dynamic";

interface HomeProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function HomePage({ searchParams }: HomeProps) {
  const { page } = await searchParams;
  const currentPage = Number(page ?? 1);

  const { posts, totalPages } = await getPosts(currentPage, 9).catch(() => ({ posts: [], totalPages: 1, total: 0 }));

  return (
    <PageTransition>
      <div className="pt-20">
        <div className="mb-16">
          <p className="text-xs text-zinc-600 uppercase tracking-widest mb-3">Blog</p>
          <h1 className="text-4xl font-bold tracking-tight">최신 글</h1>
        </div>
        {posts.length === 0 ? (
          <p className="text-zinc-600">게시글이 없습니다.</p>
        ) : (
          <div>
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
        <Pagination currentPage={currentPage} totalPages={totalPages} basePath="/" />
      </div>
    </PageTransition>
  );
}
