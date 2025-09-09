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
  passwordHash?: string;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { email, password, currentPassword } = req.body;
    
    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Read current profile
    const currentProfile = await readJsonFile<Profile>('profile.json');
    
    // Demo validation - in real app, verify current password
    if (currentPassword && currentProfile.passwordHash !== 'demo_hash_' + currentPassword) {
      return res.status(400).json({ error: 'Current password is incorrect' });
    }

    // Update credentials
    const updatedProfile: Profile = {
      ...currentProfile,
      email,
      passwordHash: 'demo_hash_' + password, // Demo hash - in real app use proper hashing
      updatedAt: new Date().toISOString(),
    };

    // Save updated profile
    await writeJsonFile('profile.json', updatedProfile);
    
    res.status(200).json({ 
      message: 'Credentials updated successfully',
      email: updatedProfile.email 
    });
  } catch (error) {
    console.error('Credentials API error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

