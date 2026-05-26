import type { NextApiRequest, NextApiResponse } from 'next';
import { findUserByEmail } from '@/lib/users';
import { isMailConfigured, sendVerificationEmail } from '@/lib/mail';
import {
  canResendCode,
  generateVerificationCode,
  saveVerificationCode,
} from '@/lib/verificationCodes';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { email } = req.body;
    const normalizedEmail = String(email || '').trim().toLowerCase();

    if (!normalizedEmail || !EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({ error: 'Invalid email' });
    }

    const existing = await findUserByEmail(normalizedEmail);
    if (existing) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    if (!(await canResendCode(normalizedEmail))) {
      return res.status(429).json({ error: 'Please wait before requesting a new code' });
    }

    const code = generateVerificationCode();
    await saveVerificationCode(normalizedEmail, code);

    const isDev = process.env.NODE_ENV === 'development';
    const mailConfigured = isMailConfigured();

    if (mailConfigured) {
      await sendVerificationEmail({ to: normalizedEmail, code });
    } else if (isDev) {
      console.log(`[dev] Verification code for ${normalizedEmail}: ${code}`);
    } else {
      return res.status(503).json({ error: 'SMTP_NOT_CONFIGURED' });
    }

    return res.status(200).json({
      message: 'Verification code sent',
      developmentHint: !mailConfigured && isDev ? 'DEV_CONSOLE_CODE' : undefined,
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'SMTP_NOT_CONFIGURED') {
      return res.status(503).json({ error: 'SMTP_NOT_CONFIGURED' });
    }
    if (error instanceof Error && error.message === 'SMTP_CONNECTION_FAILED') {
      return res.status(503).json({ error: 'SMTP_CONNECTION_FAILED' });
    }
    console.error('Send verification code error:', error);
    return res.status(500).json({ error: 'Failed to send verification code' });
  }
}
