import { getPostBySlug, formatDate } from "@/lib/wordpress";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageTransition from "@/components/PageTransition";

export const dynamic = "force-dynamic";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Not Found" };

  return {
    title: post.title.rendered.replace(/<[^>]+>/g, ""),
    description: post.excerpt.rendered.replace(/<[^>]+>/g, "").slice(0, 160),
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const featuredImage = post._embedded?.["wp:featuredmedia"]?.[0];
  const categories = post._embedded?.["wp:term"]?.[0] ?? [];

  return (
    <PageTransition>
      <article className="max-w-2xl mx-auto pt-20">
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="text-xs text-zinc-500 hover:text-white uppercase tracking-widest transition-colors"
              >
                {cat.name}
              </Link>
            ))}
            <time className="text-xs text-zinc-600">{formatDate(post.date)}</time>
          </div>
          <h1
            className="text-3xl font-bold leading-tight tracking-tight"
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
        </div>

        {featuredImage && (
          <div className="relative w-full h-72 mb-12 overflow-hidden">
            <Image
              src={featuredImage.source_url}
              alt={featuredImage.alt_text || post.title.rendered}
              fill
              className="object-cover grayscale"
              priority
              sizes="(max-width: 768px) 100vw, 672px"
            />
          </div>
        )}

        <div
          className="wp-content"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />

        <div className="mt-16 pt-8 border-t border-zinc-900">
          <Link href="/" className="text-sm text-zinc-500 hover:text-white transition-colors">
            ← 목록으로
          </Link>
        </div>
      </article>
    </PageTransition>
  );
}
