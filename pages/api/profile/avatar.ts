import { NextApiRequest, NextApiResponse } from 'next';
import { readJsonFile, writeJsonFile } from '@/lib/fsJson';
import fs from 'fs';
import path from 'path';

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
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { dataUrl } = req.body;
    
    if (!dataUrl) {
      return res.status(400).json({ error: 'Data URL is required' });
    }

    // Parse data URL
    const matches = dataUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return res.status(400).json({ error: 'Invalid data URL format' });
    }

    const mimeType = matches[1];
    const base64Data = matches[2];
    
    // Determine file extension from MIME type
    const ext = mimeType.split('/')[1] || 'png';
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    
    if (!allowedTypes.includes(mimeType)) {
      return res.status(400).json({ error: 'Invalid image type. Only JPEG, PNG, GIF, and WebP are allowed.' });
    }

    // Generate filename with timestamp
    const timestamp = Date.now();
    const filename = `${timestamp}.${ext}`;
    const filePath = path.join(process.cwd(), 'public', 'uploads', filename);

    // Write file
    fs.writeFileSync(filePath, base64Data, 'base64');

    // Update profile with new avatar URL
    const currentProfile = await readJsonFile<Profile>('profile.json');
    const updatedProfile: Profile = {
      ...currentProfile,
      avatar: `/uploads/${filename}`,
      updatedAt: new Date().toISOString(),
    };

    await writeJsonFile('profile.json', updatedProfile);

    res.status(200).json({ 
      url: `/uploads/${filename}`,
      message: 'Avatar updated successfully'
    });
  } catch (error) {
    console.error('Avatar API error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

