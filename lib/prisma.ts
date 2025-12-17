import "dotenv/config";
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../generated/prisma/client';

const adapter = new PrismaMariaDb({
    host: "localhost",
    user: "root",
    password:"1234",
    database:"milk",
    connectionLimit: 5
});

const prisma = new PrismaClient({ adapter });

export { prisma }