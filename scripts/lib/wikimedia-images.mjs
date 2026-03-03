const BANNED_FILE_PATTERNS = [
  /(^|[-_ ])map([-. _]|$)/i,
  /locator/i,
  /highlight/i,
  /seal/i,
  /flag/i,
  /logo/i,
  /wordmark/i,
  /icon/i,
  /symbol/i,
  /coat[-_ ]?of[-_ ]?arms/i,
  /coa([-. _]|$)/i,
  /route/i,
  /freeway/i,
  /highway/i,
  /diagram/i,
  /blank/i
];

const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const RETRYABLE_STATUS_CODES = new Set([429, 500, 502, 503, 504]);

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchJson(url, userAgent, attempt = 0) {
  const res = await fetch(url, {
    headers: {
      'user-agent': userAgent
    }
  });

  if (!res.ok && RETRYABLE_STATUS_CODES.has(res.status) && attempt < 4) {
    const retryAfter = Number(res.headers.get('retry-after') || '0');
    const delayMs = retryAfter > 0 ? retryAfter * 1000 : 750 * 2 ** attempt;
    await sleep(delayMs);
    return fetchJson(url, userAgent, attempt + 1);
  }

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }

  return res.json();
}

export function encodeTitle(title) {
  return encodeURIComponent(title.replace(/ /g, '_'));
}

function getExtension(fileTitle) {
  const lower = fileTitle.toLowerCase();
  const idx = lower.lastIndexOf('.');
  return idx >= 0 ? lower.slice(idx) : '';
}

function isLikelyPhotoTitle(fileTitle) {
  const extension = getExtension(fileTitle);
  if (!ALLOWED_EXTENSIONS.has(extension)) {
    return false;
  }

  return !BANNED_FILE_PATTERNS.some((pattern) => pattern.test(fileTitle));
}

async function getImageInfo(fileTitle, userAgent) {
  const normalizedTitle = fileTitle.startsWith('File:') ? fileTitle : `File:${fileTitle}`;
  const metadataUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeTitle(
    normalizedTitle
  )}&prop=imageinfo&iiprop=url|mime|extmetadata&format=json&origin=*`;
  const metadata = await fetchJson(metadataUrl, userAgent);
  const filePage = Object.values(metadata.query?.pages || {})[0];
  const imageInfo = filePage?.imageinfo?.[0];

  if (!imageInfo?.url || imageInfo.mime === 'image/svg+xml') {
    return null;
  }

  return {
    fileTitle: normalizedTitle,
    imageUrl: imageInfo.url,
    descriptionUrl: imageInfo.descriptionurl || '',
    license:
      imageInfo.extmetadata?.LicenseShortName?.value ||
      imageInfo.extmetadata?.UsageTerms?.value ||
      'Unknown'
  };
}

export async function getPageImageCandidates(title, userAgent) {
  const candidates = [];
  const seen = new Set();

  const pageImageUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&titles=${encodeTitle(
    title
  )}&piprop=original|name&format=json&origin=*`;
  const pageImageData = await fetchJson(pageImageUrl, userAgent);
  const page = Object.values(pageImageData.query?.pages || {})[0];

  if (page?.pageimage) {
    const pageImageTitle = String(page.pageimage).startsWith('File:')
      ? String(page.pageimage)
      : `File:${String(page.pageimage)}`;
    if (isLikelyPhotoTitle(pageImageTitle)) {
      seen.add(pageImageTitle);
      candidates.push(pageImageTitle);
    }
  }

  const imagesUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=images&titles=${encodeTitle(
    title
  )}&imlimit=max&format=json&origin=*`;
  const imagesData = await fetchJson(imagesUrl, userAgent);
  const imagesPage = Object.values(imagesData.query?.pages || {})[0];

  for (const image of imagesPage?.images || []) {
    const fileTitle = String(image.title || '');
    if (!fileTitle || seen.has(fileTitle) || !isLikelyPhotoTitle(fileTitle)) {
      continue;
    }
    seen.add(fileTitle);
    candidates.push(fileTitle);
  }

  const resolved = [];
  for (const fileTitle of candidates.slice(0, 12)) {
    const imageInfo = await getImageInfo(fileTitle, userAgent);
    if (imageInfo) {
      resolved.push(imageInfo);
    }
  }

  return resolved;
}
