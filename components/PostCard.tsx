import Link from "next/link";
import Image from "next/image";
import { Post, formatDate } from "@/lib/wordpress";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const featuredImage = post._embedded?.["wp:featuredmedia"]?.[0];
  const categories = post._embedded?.["wp:term"]?.[0] ?? [];

  return (
    <article className="group border-b border-zinc-900 py-8 first:pt-0">
      <div className="flex items-start justify-between gap-8">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="text-xs text-zinc-500 hover:text-white transition-colors uppercase tracking-widest"
              >
                {cat.name}
              </Link>
            ))}
            <time className="text-xs text-zinc-600">{formatDate(post.date)}</time>
          </div>
          <h2 className="text-xl font-semibold leading-snug mb-2">
            <Link
              href={`/posts/${post.slug}`}
              className="hover:opacity-60 transition-opacity"
            >
              <span dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
            </Link>
          </h2>
          <div
            className="text-sm text-zinc-500 line-clamp-2 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
          />
        </div>
        {featuredImage && (
          <Link href={`/posts/${post.slug}`} className="flex-shrink-0">
            <div className="relative w-24 h-24 overflow-hidden">
              <Image
                src={featuredImage.source_url}
                alt={featuredImage.alt_text || post.title.rendered}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                sizes="96px"
              />
            </div>
          </Link>
        )}
      </div>
    </article>
  );
}
