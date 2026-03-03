import type { Actions, PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';
import { ensureBlogInfra } from '$lib/server/blog-infra';
import { slugify } from '$lib/server/format';
import { fail, redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ url }) => {
  await ensureBlogInfra(prisma);
  const q = (url.searchParams.get('q') ?? '').trim();

  const rows = await prisma.$queryRawUnsafe<Array<{ id:number; title:string; slug:string; status:string; published_at:string|null; updated_at:string }>>(
    `SELECT id,title,slug,status,published_at,updated_at FROM blog_posts
     ${q ? 'WHERE title LIKE ? OR slug LIKE ?' : ''}
     ORDER BY updated_at DESC LIMIT 200`,
    ...(q ? [`%${q}%`, `%${q}%`] : [])
  );

  return { q, posts: rows };
};

export const actions: Actions = {
  create: async ({ request }) => {
    await ensureBlogInfra(prisma);
    const f = await request.formData();
    const title = String(f.get('title') ?? '').trim();
    const content = String(f.get('content_md') ?? '').trim();
    if (!title || !content) return fail(400, { message: 'Title and content are required.' });

    const slugBase = slugify(title);
    let slug = slugBase;
    let i = 1;
    while (true) {
      const e = await prisma.$queryRawUnsafe<Array<{ c:number }>>('SELECT COUNT(*) c FROM blog_posts WHERE slug=?', slug);
      if (!Number(e[0]?.c)) break;
      i += 1;
      slug = `${slugBase}-${i}`;
    }

    await prisma.$executeRawUnsafe(
      `INSERT INTO blog_posts (title,slug,excerpt,content_md,status,author_name,seo_title,seo_description,published_at)
       VALUES (?,?,?,?, 'draft','calcharge Editorial',?,?,NULL)`,
      title,
      slug,
      String(f.get('excerpt') ?? '').trim() || null,
      content,
      title,
      String(f.get('excerpt') ?? '').trim() || null
    );

    throw redirect(303, '/admin/blog');
  }
};
