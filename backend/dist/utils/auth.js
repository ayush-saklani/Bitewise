import { createHmac, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { env } from '../config/env.js';
const scrypt = promisify(scryptCallback);
const encode = (value) => Buffer.from(value).toString('base64url');
export async function hashPassword(password) {
    const salt = randomBytes(16).toString('hex');
    const key = (await scrypt(password, salt, 64));
    return `${salt}:${key.toString('hex')}`;
}
export async function verifyPassword(password, stored) {
    const [salt, hash] = stored.split(':');
    if (!salt || !hash)
        return false;
    const actual = (await scrypt(password, salt, 64));
    const expected = Buffer.from(hash, 'hex');
    return actual.length === expected.length && timingSafeEqual(actual, expected);
}
export function createToken(userId) {
    const payload = encode(JSON.stringify({ sub: userId, exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7 }));
    const signature = createHmac('sha256', env.authSecret).update(payload).digest('base64url');
    return `${payload}.${signature}`;
}
export function readToken(token) {
    const [payload, signature] = token.split('.');
    if (!payload || !signature)
        return null;
    const expected = createHmac('sha256', env.authSecret).update(payload).digest();
    let supplied;
    try {
        supplied = Buffer.from(signature, 'base64url');
    }
    catch {
        return null;
    }
    if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied))
        return null;
    try {
        const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString());
        return parsed.sub && parsed.exp && parsed.exp > Date.now() / 1000 ? parsed.sub : null;
    }
    catch {
        return null;
    }
}
