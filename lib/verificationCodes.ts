import crypto from 'crypto';
import { readJsonFile, writeJsonFile } from '@/lib/fsJson';

const CODES_FILE = 'email-verifications.json';
const CODE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const RESEND_COOLDOWN_MS = 60 * 1000; // 1 minute
const AUTH_SECRET = process.env.AUTH_SECRET || 'japanese-shop-dev-secret';

interface VerificationEntry {
  codeHash: string;
  expiresAt: string;
  lastSentAt: string;
}

type VerificationStore = Record<string, VerificationEntry>;

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function hashCode(email: string, code: string): string {
  return crypto
    .createHash('sha256')
    .update(`${normalizeEmail(email)}:${code}:${AUTH_SECRET}`)
    .digest('hex');
}

async function readStore(): Promise<VerificationStore> {
  try {
    return await readJsonFile<VerificationStore>(CODES_FILE);
  } catch {
    return {};
  }
}

async function writeStore(store: VerificationStore): Promise<void> {
  await writeJsonFile(CODES_FILE, store);
}

export function generateVerificationCode(): string {
  return String(crypto.randomInt(100000, 1000000));
}

export async function saveVerificationCode(email: string, code: string): Promise<void> {
  const key = normalizeEmail(email);
  const store = await readStore();
  const now = new Date();

  store[key] = {
    codeHash: hashCode(email, code),
    expiresAt: new Date(now.getTime() + CODE_TTL_MS).toISOString(),
    lastSentAt: now.toISOString(),
  };

  await writeStore(store);
}

export async function canResendCode(email: string): Promise<boolean> {
  const store = await readStore();
  const entry = store[normalizeEmail(email)];
  if (!entry) return true;

  const elapsed = Date.now() - new Date(entry.lastSentAt).getTime();
  return elapsed >= RESEND_COOLDOWN_MS;
}

export async function verifyCode(email: string, code: string): Promise<
  'valid' | 'invalid' | 'expired' | 'missing'
> {
  const key = normalizeEmail(email);
  const store = await readStore();
  const entry = store[key];

  if (!entry) return 'missing';

  if (new Date(entry.expiresAt).getTime() < Date.now()) {
    return 'expired';
  }

  const normalizedCode = code.trim();
  if (!/^\d{6}$/.test(normalizedCode)) {
    return 'invalid';
  }

  if (entry.codeHash !== hashCode(email, normalizedCode)) {
    return 'invalid';
  }

  return 'valid';
}

export async function clearVerificationCode(email: string): Promise<void> {
  const key = normalizeEmail(email);
  const store = await readStore();
  delete store[key];
  await writeStore(store);
}
