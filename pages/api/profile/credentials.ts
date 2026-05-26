import { NextApiRequest, NextApiResponse } from 'next';
import { requireAuth } from '@/lib/auth';
import { hashPassword } from '@/lib/password';
import { findUserById, saveUser } from '@/lib/users';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const userId = requireAuth(req, res);
  if (!userId) return;

  try {
    const { email, password, currentPassword } = req.body;
    
    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const currentUser = await findUserById(userId);
    if (!currentUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (currentPassword && currentUser.passwordHash !== hashPassword(currentPassword)) {
      return res.status(400).json({ error: 'Current password is incorrect' });
    }

    const updatedUser = {
      ...currentUser,
      email,
      passwordHash: hashPassword(password),
      updatedAt: new Date().toISOString(),
    };

    await saveUser(updatedUser);

    res.status(200).json({
      message: 'Credentials updated successfully',
      email: updatedUser.email,
    });
  } catch (error) {
    console.error('Credentials API error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

