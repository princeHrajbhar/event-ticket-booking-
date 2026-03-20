import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  port: Number(process.env.DATABASE_PORT),
  connectionLimit: 10,

  // ✅ ADD THIS (CRITICAL FOR TiDB)
  ssl: {
    rejectUnauthorized: true,
  },
});

const prisma = new PrismaClient({ adapter });

export { prisma };