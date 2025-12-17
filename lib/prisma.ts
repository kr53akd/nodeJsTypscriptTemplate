import "dotenv/config";
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../generated/prisma/client';

const adapter = new PrismaMariaDb({
    host: "localhost",
    user: "desidu",
    password:"1234",
    database:"desidu",
    connectionLimit: 5
});

const prisma = new PrismaClient({ adapter });

export { prisma }