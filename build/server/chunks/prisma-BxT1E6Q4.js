import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis;
const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: ["error", "warn"]
});
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export { prisma as p };
//# sourceMappingURL=prisma-BxT1E6Q4.js.map
