import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { ensureBlogInfra } from '$lib/server/blog-infra';

export const load: PageServerLoad = async ({ url }) => {
  await ensureBlogInfra(prisma);

  const page = Math.max(1, Number(url.searchParams.get('page') ?? '1'));
  const pageSize = 4;

  const [rows, totalRows] = await Promise.all([
    prisma.$queryRawUnsafe<Array<{
      id: number;
      title: string;
      slug: string;
      excerpt: string | null;
      hero_image: string | null;
      author_name: string | null;
      published_at: string | null;
    }>>(
      `SELECT id, title, slug, excerpt, hero_image, author_name, published_at
       FROM blog_posts
       WHERE status = 'published'
       ORDER BY published_at DESC, id DESC
       LIMIT ? OFFSET ?`,
      pageSize,
      (page - 1) * pageSize
    ),
    prisma.$queryRawUnsafe<Array<{ total: bigint | number }>>(
      `SELECT COUNT(*) AS total FROM blog_posts WHERE status = 'published'`
    )
  ]);

  const total = Number(totalRows[0]?.total ?? 0);

  return {
    page,
    pageSize,
    total,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
    posts: rows.map((r) => ({
      id: r.id,
      title: r.title,
      slug: r.slug,
      excerpt: r.excerpt ?? '',
      heroImage: r.hero_image,
      author: r.author_name ?? 'BayCharge Editorial',
      publishedAt: r.published_at
    }))
  };
};
