import { prisma } from '$lib/server/prisma';

export interface CountyProfile {
  countyName: string;
  countySlug: string;
  heroImageUrl: string;
  heroSourceUrl: string | null;
  heroLicense: string | null;
  seoDescription: string | null;
}

let ready = false;

export async function ensureCountyProfilesTable() {
  if (ready) return;

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS county_profiles (
      county_name VARCHAR(191) NOT NULL PRIMARY KEY,
      county_slug VARCHAR(191) NOT NULL UNIQUE,
      hero_image_url VARCHAR(1024) NULL,
      hero_source_url VARCHAR(1024) NULL,
      hero_license VARCHAR(191) NULL,
      seo_description TEXT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  ready = true;
}

export async function getCountyProfiles() {
  await ensureCountyProfilesTable();

  const rows = await prisma.$queryRawUnsafe<Array<{
    county_name: string;
    county_slug: string;
    hero_image_url: string | null;
    hero_source_url: string | null;
    hero_license: string | null;
    seo_description: string | null;
  }>>(
    `SELECT county_name, county_slug, hero_image_url, hero_source_url, hero_license, seo_description
     FROM county_profiles`
  );

  return rows.map((row) => ({
    countyName: row.county_name,
    countySlug: row.county_slug,
    heroImageUrl: row.hero_image_url ?? '',
    heroSourceUrl: row.hero_source_url,
    heroLicense: row.hero_license,
    seoDescription: row.seo_description
  }));
}
