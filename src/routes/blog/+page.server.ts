import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { ensureBlogInfra } from '$lib/server/blog-infra';

export const load: PageServerLoad = async ({ url }) => {
  await ensureBlogInfra(prisma);

  const page = Math.max(1, Number(url.searchParams.get('page') ?? '1'));
  const q = (url.searchParams.get('q') ?? '').trim();
  const subscribed = (url.searchParams.get('subscribed') ?? '').trim();
  const pageSize = 4;

  const whereSql = q
    ? `WHERE status = 'published' AND (title LIKE ? OR excerpt LIKE ? OR content_md LIKE ?)`
    : `WHERE status = 'published'`;

  const queryArgs = q ? [`%${q}%`, `%${q}%`, `%${q}%`] : [];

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
       ${whereSql}
       ORDER BY published_at DESC, id DESC
       LIMIT ? OFFSET ?`,
      ...queryArgs,
      pageSize,
      (page - 1) * pageSize
    ),
    prisma.$queryRawUnsafe<Array<{ total: bigint | number }>>(
      `SELECT COUNT(*) AS total FROM blog_posts ${whereSql}`,
      ...queryArgs
    )
  ]);

  const total = Number(totalRows[0]?.total ?? 0);

  return {
    page,
    q,
    subscribed,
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
