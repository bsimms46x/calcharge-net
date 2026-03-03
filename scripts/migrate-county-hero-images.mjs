import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { createWriteStream, promises as fs } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';
import { spawn } from 'node:child_process';
import { encodeTitle, fetchJson, getPageImageCandidates } from './lib/wikimedia-images.mjs';

const prisma = new PrismaClient({ log: ['error'] });
const remote = process.env.RCLONE_REMOTE || 'clawd:calcharge/counties/heroes/ca';
const publicBaseUrl = (process.env.S3_PUBLIC_BASE_URL || '').replace(/\/+$/, '');
const limitArg = Number(process.argv.find((arg) => arg.startsWith('--limit='))?.split('=')[1] || '10');
const dryRun = process.argv.includes('--dry-run');
const USER_AGENT = 'calcharge-county-image-migrator/1.0';
const COUNTY_CITY_MAP = {
  Alameda: ['Alameda', 'Albany', 'Berkeley', 'Dublin', 'Emeryville', 'Fremont', 'Hayward', 'Livermore', 'Newark', 'Oakland', 'Piedmont', 'Pleasanton', 'San Leandro', 'Union City'],
  'Contra Costa': ['Antioch', 'Brentwood', 'Concord', 'Danville', 'El Cerrito', 'Hercules', 'Lafayette', 'Martinez', 'Moraga', 'Orinda', 'Pinole', 'Pittsburg', 'Pleasant Hill', 'Richmond', 'San Pablo', 'Walnut Creek'],
  Marin: ['Corte Madera', 'Fairfax', 'Larkspur', 'Mill Valley', 'Novato', 'San Anselmo', 'San Rafael', 'Sausalito'],
  Napa: ['American Canyon', 'Calistoga', 'Napa', 'St. Helena', 'Yountville'],
  'San Francisco': ['San Francisco'],
  'San Mateo': ['Belmont', 'Burlingame', 'Daly City', 'Foster City', 'Half Moon Bay', 'Menlo Park', 'Millbrae', 'Pacifica', 'Redwood City', 'San Bruno', 'San Carlos', 'San Mateo', 'South San Francisco'],
  'Santa Clara': ['Campbell', 'Cupertino', 'Gilroy', 'Los Altos', 'Los Gatos', 'Milpitas', 'Morgan Hill', 'Mountain View', 'Palo Alto', 'San Jose', 'Santa Clara', 'Saratoga', 'Sunnyvale'],
  Solano: ['Benicia', 'Dixon', 'Fairfield', 'Rio Vista', 'Suisun City', 'Vacaville', 'Vallejo'],
  Sonoma: ['Cloverdale', 'Cotati', 'Healdsburg', 'Petaluma', 'Rohnert Park', 'Santa Rosa', 'Sebastopol', 'Sonoma', 'Windsor']
};

function runCommand(cmd, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (chunk) => {
      stdout += String(chunk);
    });

    child.stderr.on('data', (chunk) => {
      stderr += String(chunk);
    });

    child.on('close', (code) => {
      if (code === 0) resolve({ stdout, stderr });
      else reject(new Error(`${cmd} ${args.join(' ')} failed with code ${code}\n${stderr}`));
    });
  });
}

async function resolveWikipediaTitle(countyName) {
  const exactTitle = `${countyName} County, California`;
  const exactUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeTitle(exactTitle)}&format=json&origin=*`;
  const exact = await fetchJson(exactUrl, USER_AGENT);
  const exactPage = Object.values(exact.query?.pages || {})[0];
  if (exactPage && !('missing' in exactPage)) return exactTitle;

  const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
    `${countyName} County California`
  )}&srlimit=5&format=json&origin=*`;
  const search = await fetchJson(searchUrl, USER_AGENT);
  return search.query?.search?.[0]?.title ?? null;
}

function extensionFromUrl(url) {
  const pathname = new URL(url).pathname.toLowerCase();
  if (pathname.endsWith('.png')) return '.png';
  if (pathname.endsWith('.webp')) return '.webp';
  return '.jpg';
}

async function downloadToTemp(url, slug) {
  const res = await fetch(url, { headers: { 'user-agent': 'calcharge-county-image-migrator/1.0' } });
  if (!res.ok || !res.body) throw new Error(`Unable to download ${url}`);
  const ext = extensionFromUrl(url);
  const filePath = path.join(tmpdir(), `${slug}${ext}`);
  await pipeline(Readable.fromWeb(res.body), createWriteStream(filePath));
  return { filePath, ext };
}

async function uploadFile(localPath, fileName) {
  await runCommand('rclone', ['copyto', localPath, `${remote}/${fileName}`]);
}

async function ensureCountyProfilesTable() {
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
}

async function main() {
  if (!publicBaseUrl) throw new Error('S3_PUBLIC_BASE_URL is required');

  await ensureCountyProfilesTable();

  const existing = await prisma.$queryRawUnsafe(
    `SELECT county_name FROM county_profiles WHERE hero_image_url IS NOT NULL AND hero_image_url <> ''`
  );
  const existingSet = new Set(existing.map((row) => row.county_name));

  const targetCounties = Object.keys(COUNTY_CITY_MAP)
    .filter((countyName) => !existingSet.has(countyName))
    .slice(0, limitArg);

  const results = [];

  for (const countyName of targetCounties) {
    const countySlug = countyName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

    try {
      const title = await resolveWikipediaTitle(countyName);
      if (!title) {
        results.push({ county: countyName, status: 'skipped', reason: 'no-title' });
        continue;
      }

      const pageImages = await getPageImageCandidates(title, USER_AGENT);
      if (!pageImages.length) {
        results.push({ county: countyName, status: 'skipped', reason: 'no-image' });
        continue;
      }

      let updated = false;

      for (const pageImage of pageImages) {
        let filePath = '';

        try {
          const download = await downloadToTemp(pageImage.imageUrl, countySlug);
          filePath = download.filePath;
          const fileName = `${countySlug}${download.ext}`;

          if (!dryRun) {
            await uploadFile(filePath, fileName);
            await prisma.$executeRawUnsafe(
              `INSERT INTO county_profiles (county_name, county_slug, hero_image_url, hero_source_url, hero_license)
               VALUES (?, ?, ?, ?, ?)
               ON DUPLICATE KEY UPDATE
                 county_slug = VALUES(county_slug),
                 hero_image_url = VALUES(hero_image_url),
                 hero_source_url = VALUES(hero_source_url),
                 hero_license = VALUES(hero_license)`,
              countyName,
              countySlug,
              `${publicBaseUrl}/counties/heroes/ca/${fileName}`,
              pageImage.descriptionUrl,
              pageImage.license
            );
          }

          const result = {
            county: countyName,
            status: 'updated',
            fileName,
            source: pageImage.descriptionUrl,
            license: pageImage.license
          };
          results.push(result);
          console.log(JSON.stringify(result));
          updated = true;
          break;
        } catch {
          continue;
        } finally {
          if (filePath) {
            await fs.rm(filePath, { force: true });
          }
        }
      }

      if (!updated) {
        results.push({ county: countyName, status: 'failed', reason: 'download-failed' });
      }
    } catch (error) {
      const failure = {
        county: countyName,
        status: 'failed',
        error: error instanceof Error ? error.message : String(error)
      };
      results.push(failure);
      console.error(JSON.stringify(failure));
    }
  }

  const summary = results.reduce((acc, result) => {
    acc[result.status] = (acc[result.status] || 0) + 1;
    return acc;
  }, {});

  console.log(JSON.stringify({ summary }, null, 2));
  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});
