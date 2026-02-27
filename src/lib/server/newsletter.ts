import { prisma } from '$lib/server/prisma';

export async function ensureNewsletterTable() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(191) NOT NULL UNIQUE,
      source VARCHAR(80) NULL,
      status VARCHAR(40) NOT NULL DEFAULT 'pending',
      provider VARCHAR(40) NOT NULL DEFAULT 'beehiiv',
      provider_subscriber_id VARCHAR(191) NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_newsletter_source (source),
      INDEX idx_newsletter_status (status)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);
}

export async function upsertSubscriber(email: string, source = 'site') {
  await ensureNewsletterTable();
  await prisma.$executeRawUnsafe(
    `INSERT INTO newsletter_subscribers (email, source, status)
     VALUES (?, ?, 'pending')
     ON DUPLICATE KEY UPDATE source = VALUES(source), updated_at = CURRENT_TIMESTAMP`,
    email,
    source
  );
}

export async function markSubscriberStatus(email: string, status: string, providerId?: string | null) {
  await ensureNewsletterTable();
  await prisma.$executeRawUnsafe(
    `UPDATE newsletter_subscribers
     SET status = ?, provider_subscriber_id = COALESCE(?, provider_subscriber_id), updated_at = CURRENT_TIMESTAMP
     WHERE email = ?`,
    status,
    providerId ?? null,
    email
  );
}
