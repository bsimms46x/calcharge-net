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

const SEEDED_LICENSE = 'Seeded BayCharge featured city image';
const STATE_NAME_BY_CODE = {
  CA: 'California'
};

const remote = process.env.RCLONE_REMOTE || 'clawd:calcharge/cities/heroes/ca';
const publicBaseUrl = (process.env.S3_PUBLIC_BASE_URL || '').replace(/\/+$/, '');
const limitArg = Number(process.argv.find((arg) => arg.startsWith('--limit='))?.split('=')[1] || '10');
const dryRun = process.argv.includes('--dry-run');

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
      if (code === 0) {
        resolve({ stdout, stderr });
      } else {
        reject(new Error(`${cmd} ${args.join(' ')} failed with code ${code}\n${stderr}`));
      }
    });
  });
}

const USER_AGENT = 'calcharge-city-image-migrator/1.0';

async function resolveWikipediaTitle(city, state) {
  const stateName = STATE_NAME_BY_CODE[state] || state;
  const exactTitle = `${city}, ${stateName}`;
  const exactUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeTitle(exactTitle)}&format=json&origin=*`;
  const exact = await fetchJson(exactUrl, USER_AGENT);
  const exactPage = Object.values(exact.query?.pages || {})[0];

  if (exactPage && !('missing' in exactPage)) {
    return exactTitle;
  }

  const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
    `${city} ${stateName}`
  )}&srlimit=5&format=json&origin=*`;
  const search = await fetchJson(searchUrl, USER_AGENT);
  const results = search.query?.search || [];

  const preferred =
    results.find((result) => result.title.toLowerCase().includes(city.toLowerCase())) ||
    results[0];

  return preferred?.title ?? null;
}

function extensionFromUrl(url) {
  const pathname = new URL(url).pathname.toLowerCase();
  if (pathname.endsWith('.png')) return '.png';
  if (pathname.endsWith('.webp')) return '.webp';
  return '.jpg';
}

async function downloadToTemp(url, slug) {
  const res = await fetch(url, {
    headers: {
      'user-agent': 'calcharge-city-image-migrator/1.0'
    }
  });

  if (!res.ok || !res.body) {
    throw new Error(`Unable to download ${url}`);
  }

  const ext = extensionFromUrl(url);
  const filePath = path.join(tmpdir(), `${slug}${ext}`);
  await pipeline(Readable.fromWeb(res.body), createWriteStream(filePath));
  return { filePath, ext };
}

async function uploadFile(localPath, fileName) {
  await runCommand('rclone', ['copyto', localPath, `${remote}/${fileName}`]);
}

async function migrateRow(row) {
  const title = await resolveWikipediaTitle(row.city, row.state);
  if (!title) {
    return { city: row.city, status: 'skipped', reason: 'no-title' };
  }

  const pageImages = await getPageImageCandidates(title, USER_AGENT);
  if (!pageImages.length) {
    return { city: row.city, status: 'skipped', reason: 'no-image' };
  }

  for (const pageImage of pageImages) {
    let filePath = '';

    try {
      const download = await downloadToTemp(pageImage.imageUrl, row.city_slug);
      filePath = download.filePath;
      const fileName = `${row.city_slug}${download.ext}`;

      if (!dryRun) {
        await uploadFile(filePath, fileName);

        await prisma.$executeRawUnsafe(
          `UPDATE city_profiles
           SET hero_image_url = ?, hero_source_url = ?, hero_license = ?
           WHERE id = ?`,
          `${publicBaseUrl}/cities/heroes/ca/${fileName}`,
          pageImage.descriptionUrl,
          pageImage.license,
          row.id
        );
      }

      return {
        city: row.city,
        status: 'updated',
        fileName,
        source: pageImage.descriptionUrl,
        license: pageImage.license
      };
    } catch {
      continue;
    } finally {
      if (filePath) {
        await fs.rm(filePath, { force: true });
      }
    }
  }

  return { city: row.city, status: 'failed', reason: 'download-failed' };
}

async function main() {
  if (!publicBaseUrl) {
    throw new Error('S3_PUBLIC_BASE_URL is required');
  }

  const rows = await prisma.$queryRawUnsafe(
    `SELECT id, city, state, city_slug
     FROM city_profiles
     WHERE hero_license = ?
     ORDER BY city
     LIMIT ?`,
    SEEDED_LICENSE,
    limitArg
  );

  const results = [];

  for (const row of rows) {
    try {
      const result = await migrateRow(row);
      results.push(result);
      console.log(JSON.stringify(result));
    } catch (error) {
      const failure = {
        city: row.city,
        status: 'failed',
        error: error instanceof Error ? error.message : String(error)
      };
      results.push(failure);
      console.error(JSON.stringify(failure));
    }
  }

  const summary = results.reduce(
    (acc, result) => {
      acc[result.status] = (acc[result.status] || 0) + 1;
      return acc;
    },
    {}
  );

  console.log(JSON.stringify({ summary }, null, 2));
  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});
