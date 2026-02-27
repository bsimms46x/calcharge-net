function slugify(value) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").replace(/-{2,}/g, "-");
}
function stationSlug(stationName, city, id) {
  const base = stationName || city || `station-${id}`;
  return `${slugify(base)}-${id}`;
}
function toPlain(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export { stationSlug as a, slugify as s, toPlain as t };
//# sourceMappingURL=format-BYtcBcBW.js.map
