import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { withCommonGSP } from '@/lib/withCommonTranslations';
import { useTranslation } from 'next-i18next';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import AvatarUpload from '@/components/AvatarUpload';
import { useAuth } from '@/lib/useAuth';
import { useCurrencyFormat } from '@/lib/useCurrencyFormat';
import { User, Save, Lock, Package, LogOut } from 'lucide-react';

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

const ProfilePage: React.FC = () => {
  const { t } = useTranslation('common');
  const { formatPrice } = useCurrencyFormat();
  const router = useRouter();
  const { loading: authLoading, isAuthenticated, logout } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'personal' | 'security' | 'orders'>('personal');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace(`/login?returnUrl=${encodeURIComponent('/profile')}`);
    }
  }, [authLoading, isAuthenticated, router]);

  useEffect(() => {
    if (!isAuthenticated) return;
    fetchProfile();
    fetchOrders();
  }, [isAuthenticated]);

  const onLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
    } finally {
      setIsLoggingOut(false);
    }
  };

  const fetchProfile = async () => {
    try {
      const response = await fetch('/api/profile');
      if (response.ok) {
        const data = await response.json();
        setProfile(data);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders');
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  if (authLoading || !isAuthenticated || loading) {
    return (
      <Layout title={`${t('profile.title')} - ${t('title')}`}>
        <div className="container-custom py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-japanese-red mx-auto mb-4"></div>
              <p className="text-gray-600">{t('profile.loading')}</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <>
      <Seo titleKey="profile.title" />
      <Layout>
        <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-japanese-black mb-2">{t('profile.title')}</h1>
            <p className="text-gray-600">{t('profile.subtitle')}</p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            disabled={isLoggingOut}
            className="btn-secondary flex items-center justify-center space-x-2 shrink-0 disabled:opacity-50"
          >
            <LogOut size={18} />
            <span>{isLoggingOut ? t('auth.loggingOut') : t('auth.logout')}</span>
          </button>
        </div>

        {/* Message */}
        {message && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.type === 'success' 
              ? 'bg-green-50 text-green-800 border border-green-200' 
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}>
            {message.text}
          </div>
        )}

        {/* Profile Header */}
        {profile && (
          <div className="card p-6 mb-8">
            <div className="flex items-center space-x-6">
              <AvatarUpload
                currentAvatar={profile.avatar}
                onAvatarChange={(newAvatar) => {
                  setProfile({ ...profile, avatar: newAvatar });
                }}
                onMessage={showMessage}
              />
              <div>
                <h2 className="text-2xl font-semibold text-japanese-black">{profile.name}</h2>
                <p className="text-gray-600">{profile.email}</p>
                <p className="text-sm text-gray-500">
                  {t('profile.memberSince')} {new Date(profile.createdAt).toLocaleDateString('ru-RU')}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'personal', label: t('profile.personalData'), icon: User },
              { id: 'security', label: t('profile.security'), icon: Lock },
              { id: 'orders', label: t('profile.orders'), icon: Package },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'border-japanese-red text-japanese-red'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon size={20} />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {activeTab === 'personal' && profile && (
            <PersonalDataForm profile={profile} onUpdate={fetchProfile} onMessage={showMessage} />
          )}
          
          {activeTab === 'security' && (
            <SecurityForm onMessage={showMessage} />
          )}
          
          {activeTab === 'orders' && (
            <OrdersTable orders={orders} />
          )}
        </div>
      </div>
    </Layout>
    </>
  );
};

// Personal Data Form Component
const PersonalDataForm: React.FC<{
  profile: Profile;
  onUpdate: () => void;
  onMessage: (type: 'success' | 'error', text: string) => void;
}> = ({ profile, onUpdate, onMessage }) => {
  const { t } = useTranslation('common');
  const [formData, setFormData] = useState({
    name: profile.name,
    phone: profile.phone,
    email: profile.email,
    address: profile.address,
    city: profile.city,
    postcode: profile.postcode,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        onMessage('success', t('profile.dataUpdated'));
        onUpdate();
      } else {
        const error = await response.json();
        onMessage('error', error.error || t('profile.updateError'));
      }
    } catch (error) {
      onMessage('error', t('profile.updateError'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card p-6">
      <h3 className="text-xl font-semibold text-japanese-black mb-6">{t('profile.personalDataTitle')}</h3>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('profile.fullName')} *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('profile.phone')} *
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email *
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('profile.city')}
            </label>
            <input
              type="text"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="input-field"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('profile.address')}
            </label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('profile.postcode')}
            </label>
            <input
              type="text"
              value={formData.postcode}
              onChange={(e) => setFormData({ ...formData, postcode: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary flex items-center space-x-2 disabled:bg-gray-400"
        >
          <Save size={20} />
          <span>{isSubmitting ? t('profile.saving') : t('profile.saveChanges')}</span>
        </button>
      </form>
    </div>
  );
};

// Security Form Component
const SecurityForm: React.FC<{
  onMessage: (type: 'success' | 'error', text: string) => void;
}> = ({ onMessage }) => {
  const { t } = useTranslation('common');
  const [formData, setFormData] = useState({
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.newPassword !== formData.confirmPassword) {
      onMessage('error', t('profile.passwordMismatch'));
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/profile/credentials', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.newPassword,
          currentPassword: formData.currentPassword,
        }),
      });

      if (response.ok) {
        onMessage('success', t('profile.credentialsUpdated'));
        setFormData({
          email: '',
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        });
      } else {
        const error = await response.json();
        onMessage('error', error.error || t('profile.updateError'));
      }
    } catch (error) {
      onMessage('error', t('profile.updateError'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card p-6">
      <h3 className="text-xl font-semibold text-japanese-black mb-6">{t('profile.securityTitle')}</h3>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {t('profile.newEmail')}
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {t('profile.currentPassword')}
          </label>
          <input
            type="password"
            value={formData.currentPassword}
            onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {t('profile.newPassword')}
          </label>
          <input
            type="password"
            value={formData.newPassword}
            onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {t('profile.confirmPassword')}
          </label>
          <input
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            className="input-field"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary flex items-center space-x-2 disabled:bg-gray-400"
        >
          <Lock size={20} />
          <span>{isSubmitting ? t('profile.updating') : t('profile.updateCredentials')}</span>
        </button>
      </form>
    </div>
  );
};

// Orders Table Component
const OrdersTable: React.FC<{ orders: Order[] }> = ({ orders }) => {
  const { t } = useTranslation('common');
  const { formatPrice } = useCurrencyFormat();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'text-green-600 bg-green-100';
      case 'shipped': return 'text-blue-600 bg-blue-100';
      case 'processing': return 'text-yellow-600 bg-yellow-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'delivered': return t('profile.delivered');
      case 'shipped': return t('profile.shipped');
      case 'processing': return t('profile.processing');
      case 'cancelled': return t('profile.cancelled');
      default: return status;
    }
  };

  const calculateBonus = (order: Order) => {
    if (order.status === 'processing') return 0;
    return Math.round(order.total * 0.02);
  };

  return (
    <div className="card p-6">
      <h3 className="text-xl font-semibold text-japanese-black mb-6">{t('profile.myOrders')}</h3>
      
      {orders.length === 0 ? (
        <div className="text-center py-8">
          <Package size={48} className="text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">{t('profile.noOrders')}</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">{t('profile.order')}</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">{t('profile.date')}</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">{t('profile.status')}</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">{t('profile.total')}</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">{t('profile.bonuses')}</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-gray-100">
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium text-japanese-black">#{order.id}</p>
                      <p className="text-sm text-gray-500">
                        {order.items.length} {order.items.length > 1 ? t('profile.items') : t('profile.item')}
                      </p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">
                    {new Date(order.createdAt).toLocaleDateString('ru-RU')}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium text-japanese-black">
                    {formatPrice(order.total)}
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-green-600 font-medium">
                      +{calculateBonus(order)} {t('profile.bonuses').toLowerCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export const getStaticProps = withCommonGSP();

export default ProfilePage;
