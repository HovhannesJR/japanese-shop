import type { NextApiRequest, NextApiResponse } from 'next';
import crypto from 'crypto';

export const SESSION_COOKIE = 'japanese_shop_session';
const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 7; // 7 days
const AUTH_SECRET = process.env.AUTH_SECRET || 'japanese-shop-dev-secret';

import { verifyPasswordHash } from '@/lib/password';

export interface SessionProfile {
  passwordHash?: string;
  email: string;
  id: string;
}

export function verifyPassword(profile: SessionProfile, password: string): boolean {
  return verifyPasswordHash(profile.passwordHash, password);
}

function signPayload(payload: string): string {
  return crypto.createHmac('sha256', AUTH_SECRET).update(payload).digest('hex');
}

export function createSessionToken(userId: string): string {
  const issuedAt = Date.now().toString();
  const payload = `${userId}:${issuedAt}`;
  return `${payload}:${signPayload(payload)}`;
}

export function parseSessionToken(token: string | undefined): string | null {
  if (!token) return null;

  const parts = token.split(':');
  if (parts.length !== 3) return null;

  const [userId, issuedAt, signature] = parts;
  const payload = `${userId}:${issuedAt}`;
  if (signPayload(payload) !== signature) return null;

  const ageMs = Date.now() - Number(issuedAt);
  if (!Number.isFinite(ageMs) || ageMs > SESSION_MAX_AGE_SEC * 1000) return null;

  return userId;
}

export function getSessionUserId(req: NextApiRequest): string | null {
  const token = req.cookies[SESSION_COOKIE];
  return parseSessionToken(token);
}

export function setSessionCookie(res: NextApiResponse, userId: string): void {
  const token = createSessionToken(userId);
  const secure = process.env.NODE_ENV === 'production';
  const cookie = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${SESSION_MAX_AGE_SEC}`,
    secure ? 'Secure' : '',
  ]
    .filter(Boolean)
    .join('; ');

  res.setHeader('Set-Cookie', cookie);
}

export function clearSessionCookie(res: NextApiResponse): void {
  const cookie = `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
  res.setHeader('Set-Cookie', cookie);
}

export function requireAuth(
  req: NextApiRequest,
  res: NextApiResponse
): string | null {
  const userId = getSessionUserId(req);
  if (!userId) {
    res.status(401).json({ error: 'Unauthorized' });
    return null;
  }
  return userId;
}
