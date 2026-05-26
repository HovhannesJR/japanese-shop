import type { NextApiRequest, NextApiResponse } from 'next';
import { setSessionCookie, verifyPassword } from '@/lib/auth';
import { findUserByEmail, syncActiveProfile } from '@/lib/users';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await findUserByEmail(email);

    if (!user || !verifyPassword(user, password)) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    await syncActiveProfile(user);
    setSessionCookie(res, user.id);

    return res.status(200).json({
      id: user.id,
      name: user.name,
      email: user.email,
    });
  } catch (error) {
    console.error('Login API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
