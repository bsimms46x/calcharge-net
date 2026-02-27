import { prisma } from '$lib/server/prisma';

export async function ensureSettingsTable() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS site_settings (
      id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      setting_key VARCHAR(120) NOT NULL UNIQUE,
      setting_value MEDIUMTEXT NULL,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);
}

export async function getSetting(key: string, fallback = '') {
  await ensureSettingsTable();
  const rows = await prisma.$queryRawUnsafe<Array<{ setting_value: string | null }>>(
    'SELECT setting_value FROM site_settings WHERE setting_key = ? LIMIT 1',
    key
  );
  return rows[0]?.setting_value ?? fallback;
}

export async function setSetting(key: string, value: string) {
  await ensureSettingsTable();
  await prisma.$executeRawUnsafe(
    `INSERT INTO site_settings (setting_key, setting_value)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
    key,
    value
  );
}

export async function getSettings(keys: string[]) {
  await ensureSettingsTable();
  const placeholders = keys.map(() => '?').join(',');
  const rows = await prisma.$queryRawUnsafe<Array<{ setting_key: string; setting_value: string | null }>>(
    `SELECT setting_key, setting_value FROM site_settings WHERE setting_key IN (${placeholders})`,
    ...keys
  );
  const map = new Map(rows.map((r) => [r.setting_key, r.setting_value ?? '']));
  return Object.fromEntries(keys.map((k) => [k, map.get(k) ?? '']));
}
