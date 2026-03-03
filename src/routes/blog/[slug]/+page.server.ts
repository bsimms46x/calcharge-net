import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { ensureBlogInfra } from '$lib/server/blog-infra';
import { getAffiliateItems } from '$lib/server/affiliate';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

export const load: PageServerLoad = async ({ params }) => {
  await ensureBlogInfra(prisma);

  const rows = await prisma.$queryRawUnsafe<Array<{
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    content_md: string;
    hero_image: string | null;
    author_name: string | null;
    seo_title: string | null;
    seo_description: string | null;
    published_at: string | null;
  }>>(
    `SELECT id, title, slug, excerpt, content_md, hero_image, author_name, seo_title, seo_description, published_at
     FROM blog_posts
     WHERE slug = ? AND status = 'published'
     LIMIT 1`,
    params.slug
  );

  const post = rows[0];
  if (!post) throw error(404, 'Article not found');

  marked.setOptions({ breaks: true, gfm: true });
  const contentHtml = sanitizeHtml(marked.parse(post.content_md) as string, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(['h1', 'h2', 'h3', 'h4', 'img', 'blockquote']),
    allowedAttributes: {
      a: ['href', 'name', 'target', 'rel'],
      img: ['src', 'alt']
    }
  });

  return {
    post: {
      ...post,
      contentHtml,
      author: post.author_name ?? 'calcharge Editorial'
    },
    affiliateItems: getAffiliateItems()
  };
};
