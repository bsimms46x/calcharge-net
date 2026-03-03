import { prisma } from '$lib/server/prisma';

export interface CityProfileImage {
  city: string;
  state: string;
  citySlug: string;
  heroImageUrl: string;
}

export async function getCityProfileImages() {
  const rows = await prisma.$queryRawUnsafe<Array<{
    city: string;
    state: string;
    city_slug: string;
    hero_image_url: string | null;
  }>>(
    `SELECT city, state, city_slug, hero_image_url
     FROM city_profiles
     WHERE hero_image_url IS NOT NULL AND hero_image_url <> ''`
  );

  return rows.map((row) => ({
    city: row.city,
    state: row.state,
    citySlug: row.city_slug,
    heroImageUrl: row.hero_image_url ?? ''
  }));
}
