import app from './app.js';
import { env } from './config/env.js';
import { prisma } from './config/database.js';

await prisma.$connect();
const server = app.listen(env.port, () => console.log(`Fit Bite API listening on http://localhost:${env.port}`));

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => server.close(async () => { await prisma.$disconnect(); process.exit(0); }));
}
