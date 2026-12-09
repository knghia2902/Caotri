import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";

let localPrisma: PrismaClient | null = null;
let cachedD1Prisma: PrismaClient | null = null;
let lastDbBinding: any = null;
let sqliteWalPromise: Promise<void> | null = null;

function ensureSqliteWal(client: PrismaClient): void {
  if (!sqliteWalPromise) {
    sqliteWalPromise = (async () => {
      await client.$queryRawUnsafe("PRAGMA journal_mode = WAL;").catch(() => {});
      await client.$queryRawUnsafe("PRAGMA synchronous = NORMAL;").catch(() => {});
      await client.$queryRawUnsafe("PRAGMA busy_timeout = 5000;").catch(() => {});
    })();
  }
}

function getLocalPrisma(): PrismaClient {
  if (!localPrisma) {
    const globalForPrisma = globalThis as unknown as {
      prisma: PrismaClient | undefined;
    };
    localPrisma =
      globalForPrisma.prisma ??
      new PrismaClient({
        log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
      });
    if (process.env.NODE_ENV !== "production") {
      globalForPrisma.prisma = localPrisma;
    }
  }
  ensureSqliteWal(localPrisma);
  return localPrisma;
}

export function getDbClient(): PrismaClient {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { getCloudflareContext } = require("@opennextjs/cloudflare");
    const ctx = getCloudflareContext();
    if (ctx?.env?.DB) {
      if (!cachedD1Prisma || lastDbBinding !== ctx.env.DB) {
        lastDbBinding = ctx.env.DB;
        const adapter = new PrismaD1(ctx.env.DB);
        cachedD1Prisma = new PrismaClient({ adapter });
      }
      return cachedD1Prisma;
    }
  } catch {
    // Fallback to local SQLite during build / local development
  }
  return getLocalPrisma();
}

export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getDbClient();
    const value = (client as any)[prop];
    if (typeof value === "function") {
      return value.bind(client);
    }
    return value;
  },
});

export default prisma;

