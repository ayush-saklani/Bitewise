import 'dotenv/config';
const port = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535)
    throw new Error('PORT must be a valid port number');
export const env = {
    port,
    nodeEnv: process.env.NODE_ENV ?? 'development',
    databaseUrl: process.env.DATABASE_URL ?? '',
    authSecret: process.env.AUTH_SECRET ?? '',
    corsOrigins: (process.env.CORS_ORIGINS ?? 'http://localhost:5173').split(',').map((origin) => origin.trim()),
    aiProviderApiKey: process.env.AI_PROVIDER_API_KEY ?? '',
    foodDataApiKey: process.env.FOOD_DATA_API_KEY ?? '',
};
if (!env.databaseUrl)
    throw new Error('DATABASE_URL is required');
if (env.authSecret.length < 32)
    throw new Error('AUTH_SECRET must contain at least 32 characters');
