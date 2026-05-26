import { NextApiRequest, NextApiResponse } from 'next';
import { readJsonFile } from '@/lib/fsJson';
import { requireAuth } from '@/lib/auth';

interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  shippedAt?: string;
  deliveredAt?: string;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const userId = requireAuth(req, res);
  if (!userId) return;

  try {
    const orders = await readJsonFile<Order[]>('orders.json');
    const userOrders = orders.filter((order) => order.userId === userId);
    res.status(200).json(userOrders);
  } catch (error) {
    console.error('Orders API error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

