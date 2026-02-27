export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

export function stationSlug(stationName: string | null, city: string | null, id: number) {
  const base = stationName || city || `station-${id}`;
  return `${slugify(base)}-${id}`;
}

export function toPlain<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}
