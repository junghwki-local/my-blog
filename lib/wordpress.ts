const WP_URL = process.env.NEXT_PUBLIC_WORDPRESS_URL;

export interface Post {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  date: string;
  _embedded?: {
    "wp:featuredmedia"?: { source_url: string; alt_text: string }[];
    "wp:term"?: { id: number; name: string; slug: string }[][];
  };
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export async function getPosts(page = 1, perPage = 10): Promise<{ posts: Post[]; total: number; totalPages: number }> {
  const res = await fetch(
    `${WP_URL}/wp-json/wp/v2/posts?_embed&page=${page}&per_page=${perPage}`,
    { cache: "no-store" }
  );

  if (!res.ok) throw new Error("Failed to fetch posts");

  const total = Number(res.headers.get("X-WP-Total") ?? 0);
  const totalPages = Number(res.headers.get("X-WP-TotalPages") ?? 1);
  const posts: Post[] = await res.json();

  return { posts, total, totalPages };
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const res = await fetch(
    `${WP_URL}/wp-json/wp/v2/posts?slug=${slug}&_embed`,
    { cache: "no-store" }
  );

  if (!res.ok) return null;

  const posts: Post[] = await res.json();
  return posts[0] ?? null;
}

export async function getPostsByCategory(
  categoryId: number,
  page = 1,
  perPage = 10
): Promise<{ posts: Post[]; total: number; totalPages: number }> {
  const res = await fetch(
    `${WP_URL}/wp-json/wp/v2/posts?categories=${categoryId}&_embed&page=${page}&per_page=${perPage}`,
    { cache: "no-store" }
  );

  if (!res.ok) throw new Error("Failed to fetch posts by category");

  const total = Number(res.headers.get("X-WP-Total") ?? 0);
  const totalPages = Number(res.headers.get("X-WP-TotalPages") ?? 1);
  const posts: Post[] = await res.json();

  return { posts, total, totalPages };
}

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(
    `${WP_URL}/wp-json/wp/v2/categories?per_page=100`,
    { cache: "no-store" }
  );

  if (!res.ok) return [];

  return res.json();
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const res = await fetch(
    `${WP_URL}/wp-json/wp/v2/categories?slug=${slug}`,
    { cache: "no-store" }
  );

  if (!res.ok) return null;

  const categories: Category[] = await res.json();
  return categories[0] ?? null;
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
