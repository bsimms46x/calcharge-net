import type { Actions, PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { ensureBlogInfra } from '$lib/server/blog-infra';
import { fail, redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params }) => {
  await ensureBlogInfra(prisma);
  const id = Number(params.id);
  const rows = await prisma.$queryRawUnsafe<Array<any>>('SELECT * FROM blog_posts WHERE id=? LIMIT 1', id);
  return { post: rows[0] ?? null };
};

export const actions: Actions = {
  save: async ({ request, params }) => {
    await ensureBlogInfra(prisma);
    const id = Number(params.id);
    const f = await request.formData();
    const title = String(f.get('title') ?? '').trim();
    const slug = String(f.get('slug') ?? '').trim();
    const content = String(f.get('content_md') ?? '').trim();
    if (!title || !slug || !content) return fail(400, { message: 'Title, slug, content required' });
    const status = String(f.get('status') ?? 'draft') === 'published' ? 'published' : 'draft';
    await prisma.$executeRawUnsafe(
      `UPDATE blog_posts SET title=?, slug=?, excerpt=?, content_md=?, hero_image=?, status=?, seo_title=?, seo_description=?, published_at=CASE WHEN ?='published' AND published_at IS NULL THEN NOW() ELSE published_at END WHERE id=?`,
      title,
      slug,
      String(f.get('excerpt') ?? '').trim() || null,
      content,
      String(f.get('hero_image') ?? '').trim() || null,
      status,
      String(f.get('seo_title') ?? '').trim() || null,
      String(f.get('seo_description') ?? '').trim() || null,
      status,
      id
    );
    throw redirect(303, `/admin/blog/${id}`);
  }
};
