import type { NextApiRequest, NextApiResponse } from 'next';
import { setSessionCookie } from '@/lib/auth';
import { registerUser } from '@/lib/users';
import { clearVerificationCode, verifyCode } from '@/lib/verificationCodes';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, password, confirmPassword, phone, verificationCode } = req.body;

    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ error: 'Name, email and password are required' });
    }

    if (!verificationCode?.trim()) {
      return res.status(400).json({ error: 'Verification code is required' });
    }

    const codeStatus = await verifyCode(email, verificationCode);
    if (codeStatus === 'missing') {
      return res.status(400).json({ error: 'Verification code not found. Request a new code.' });
    }
    if (codeStatus === 'expired') {
      return res.status(400).json({ error: 'Verification code expired' });
    }
    if (codeStatus === 'invalid') {
      return res.status(400).json({ error: 'Invalid verification code' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match' });
    }

    if (String(password).length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    const user = await registerUser({
      name,
      email,
      password,
      phone,
    });

    await clearVerificationCode(email);
    setSessionCookie(res, user.id);

    return res.status(201).json({
      id: user.id,
      name: user.name,
      email: user.email,
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'EMAIL_EXISTS') {
      return res.status(409).json({ error: 'Email already registered' });
    }
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Register API error:', error);
    return res.status(500).json({
      error: 'Internal server error',
      details: process.env.NODE_ENV === 'development' ? message : undefined,
    });
  }
}
