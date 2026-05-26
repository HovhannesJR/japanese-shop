export function hashPassword(password: string): string {
  return `demo_hash_${password}`;
}

export function verifyPasswordHash(
  storedHash: string | undefined,
  password: string
): boolean {
  const expected = storedHash || 'demo_hash_password';
  return expected === hashPassword(password);
}
