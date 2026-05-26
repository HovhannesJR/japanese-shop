import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { withCommonGSP } from '@/lib/withCommonTranslations';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import { LogIn } from 'lucide-react';

const LoginPage: React.FC = () => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const returnUrl =
    typeof router.query.returnUrl === 'string' && router.query.returnUrl.startsWith('/')
      ? router.query.returnUrl
      : '/profile';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        await router.push(returnUrl);
        return;
      }

      const data = await response.json().catch(() => ({}));
      setError(data.error || t('auth.loginError'));
    } catch {
      setError(t('auth.loginError'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Seo titleKey="auth.loginTitle" />
      <Layout>
        <div className="container-custom py-12">
          <div className="max-w-md mx-auto card p-8">
            <h1 className="text-2xl font-bold text-japanese-black mb-2">
              {t('auth.loginTitle')}
            </h1>
            <p className="text-gray-600 mb-6">{t('auth.loginSubtitle')}</p>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-800 border border-red-200 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field"
                  required
                  autoComplete="email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('auth.password')}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field"
                  required
                  autoComplete="current-password"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full flex items-center justify-center space-x-2 disabled:bg-gray-400"
              >
                <LogIn size={20} />
                <span>{isSubmitting ? t('auth.loggingIn') : t('auth.loginButton')}</span>
              </button>
            </form>

            <p className="mt-6 text-sm text-gray-600 text-center">
              {t('auth.noAccount')}{' '}
              <Link href="/register" className="text-japanese-red hover:underline font-medium">
                {t('auth.registerButton')}
              </Link>
            </p>
          </div>
        </div>
      </Layout>
    </>
  );
};

export const getStaticProps = withCommonGSP();

export default LoginPage;
