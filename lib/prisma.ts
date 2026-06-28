import "dotenv/config"
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3"
import { PrismaClient } from "../app/generated/prisma/client"  // you fill this in

const connectionString = `${process.env.DATABASE_URL}`

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

const prisma = globalForPrisma.prisma || new PrismaClient({ 
  adapter: new PrismaBetterSqlite3({ url: connectionString }) // you fill this in — adapter needs to be created first
})

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}

export default prisma