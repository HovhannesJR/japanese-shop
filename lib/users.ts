import { readJsonFile, writeJsonFile } from '@/lib/fsJson';
import { hashPassword } from '@/lib/password';

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postcode: string;
  avatar: string;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
}

const USERS_FILE = 'users.json';

export async function readUsers(): Promise<UserRecord[]> {
  try {
    return await readJsonFile<UserRecord[]>(USERS_FILE);
  } catch {
    return [];
  }
}

export async function writeUsers(users: UserRecord[]): Promise<void> {
  await writeJsonFile(USERS_FILE, users);
}

export async function findUserByEmail(email: string): Promise<UserRecord | undefined> {
  const users = await readUsers();
  const normalized = email.toLowerCase().trim();
  return users.find((user) => user.email.toLowerCase() === normalized);
}

export async function findUserById(id: string): Promise<UserRecord | undefined> {
  const users = await readUsers();
  return users.find((user) => user.id === id);
}

export async function syncActiveProfile(user: UserRecord): Promise<void> {
  const { passwordHash: _, ...publicProfile } = user;
  await writeJsonFile('profile.json', publicProfile);
}

export async function saveUser(user: UserRecord): Promise<void> {
  const users = await readUsers();
  const index = users.findIndex((item) => item.id === user.id);
  const next = [...users];
  if (index >= 0) {
    next[index] = user;
  } else {
    next.push(user);
  }
  await writeUsers(next);
  await syncActiveProfile(user);
}

export function createUserId(): string {
  return `user_${Date.now()}`;
}

export async function registerUser(input: {
  name: string;
  email: string;
  password: string;
  phone?: string;
}): Promise<UserRecord> {
  const existing = await findUserByEmail(input.email);
  if (existing) {
    throw new Error('EMAIL_EXISTS');
  }

  const now = new Date().toISOString();
  const user: UserRecord = {
    id: createUserId(),
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone?.trim() || '',
    address: '',
    city: '',
    postcode: '',
    avatar: '/uploads/default-avatar.png',
    passwordHash: hashPassword(input.password),
    createdAt: now,
    updatedAt: now,
  };

  await saveUser(user);
  return user;
}
