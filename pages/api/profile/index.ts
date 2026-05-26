import { NextApiRequest, NextApiResponse } from 'next';
import { readJsonFile } from '@/lib/fsJson';
import { requireAuth } from '@/lib/auth';
import { findUserById, saveUser } from '@/lib/users';

interface Profile {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postcode: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const userId = requireAuth(req, res);
  if (!userId) return;

  try {
    if (req.method === 'GET') {
      const profile = await readJsonFile<Profile>('profile.json');
      res.status(200).json(profile);
    } else if (req.method === 'PUT') {
      const { name, phone, email, address, city, postcode } = req.body;
      
      // Validate required fields
      if (!name || !email || !phone) {
        return res.status(400).json({ error: 'Name, email, and phone are required' });
      }

      const currentUser = await findUserById(userId);
      if (!currentUser) {
        return res.status(404).json({ error: 'User not found' });
      }

      const updatedUser = {
        ...currentUser,
        name,
        phone,
        email,
        address: address || currentUser.address,
        city: city || currentUser.city,
        postcode: postcode || currentUser.postcode,
        updatedAt: new Date().toISOString(),
      };

      await saveUser(updatedUser);

      const { passwordHash: _, ...updatedProfile } = updatedUser;
      res.status(200).json(updatedProfile);
    } else {
      res.setHeader('Allow', ['GET', 'PUT']);
      res.status(405).json({ error: 'Method not allowed' });
    }
  } catch (error) {
    console.error('Profile API error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

