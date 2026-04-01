import { NextRequest, NextResponse } from "next/server";

const WP_URL = process.env.NEXT_PUBLIC_WORDPRESS_URL;
const WP_USER = process.env.WP_ADMIN_USER;
const WP_PASS = process.env.WP_ADMIN_PASSWORD;

export async function POST(req: NextRequest) {
  const { title, content, categoryIds, status } = await req.json();

  if (!title || !content) {
    return NextResponse.json({ error: "제목과 내용을 입력해주세요." }, { status: 400 });
  }

  const credentials = Buffer.from(`${WP_USER}:${WP_PASS}`).toString("base64");

  const res = await fetch(`${WP_URL}/wp-json/wp/v2/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${credentials}`,
    },
    body: JSON.stringify({
      title,
      content,
      status: status ?? "publish",
      categories: categoryIds ?? [],
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    return NextResponse.json({ error: err.message ?? "발행 실패" }, { status: res.status });
  }

  const post = await res.json();
  return NextResponse.json({ slug: post.slug });
}
