import { prisma } from '$lib/server/prisma';

export interface StationFeedbackSummary {
  total: number;
  up: number;
  down: number;
  accuracyPct: number | null;
  userVote: 'up' | 'down' | null;
  userReason: string | null;
  status: 'idle' | 'ok';
}

export async function ensureStationFeedbackTable() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS station_feedback (
      id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      station_id INT NOT NULL,
      vote ENUM('up','down') NOT NULL,
      reason VARCHAR(80) NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_station_feedback_station (station_id),
      INDEX idx_station_feedback_vote (vote)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);
}

export async function saveStationFeedback(stationId: number, vote: 'up' | 'down', reason?: string | null) {
  await ensureStationFeedbackTable();
  await prisma.$executeRawUnsafe(
    `INSERT INTO station_feedback (station_id, vote, reason) VALUES (?, ?, ?)`,
    stationId,
    vote,
    reason ?? null
  );
}

export async function getStationFeedbackSummary(
  stationId: number,
  userVote: 'up' | 'down' | null,
  userReason: string | null,
  status: 'idle' | 'ok'
): Promise<StationFeedbackSummary> {
  await ensureStationFeedbackTable();

  const rows = await prisma.$queryRawUnsafe<Array<{ vote: 'up' | 'down'; count: bigint | number }>>(
    `SELECT vote, COUNT(*) AS count
     FROM station_feedback
     WHERE station_id = ?
     GROUP BY vote`,
    stationId
  );

  const up = Number(rows.find((row) => row.vote === 'up')?.count ?? 0);
  const down = Number(rows.find((row) => row.vote === 'down')?.count ?? 0);
  const total = up + down;

  return {
    total,
    up,
    down,
    accuracyPct: total > 0 ? Math.round((up / total) * 100) : null,
    userVote,
    userReason,
    status
  };
}
