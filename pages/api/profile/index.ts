import { NextApiRequest, NextApiResponse } from 'next';
import { readJsonFile, writeJsonFile } from '@/lib/fsJson';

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

      // Read current profile
      const currentProfile = await readJsonFile<Profile>('profile.json');
      
      // Update profile
      const updatedProfile: Profile = {
        ...currentProfile,
        name,
        phone,
        email,
        address: address || currentProfile.address,
        city: city || currentProfile.city,
        postcode: postcode || currentProfile.postcode,
        updatedAt: new Date().toISOString(),
      };

      // Save updated profile
      await writeJsonFile('profile.json', updatedProfile);
      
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

