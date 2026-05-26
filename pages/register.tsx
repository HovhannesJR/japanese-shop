import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { withCommonGSP } from '@/lib/withCommonTranslations';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import { UserPlus } from 'lucide-react';

const RegisterPage: React.FC = () => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    verificationCode: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [codeSent, setCodeSent] = useState(false);

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === 'email') {
      setCodeSent(false);
      setSuccess('');
    }
  };

  const handleSendCode = async () => {
    setError('');
    setSuccess('');

    const email = formData.email.trim();
    if (!email) {
      setError(t('auth.enterEmailFirst'));
      return;
    }

    setIsSendingCode(true);

    try {
      const response = await fetch('/api/auth/send-verification-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setCodeSent(true);
        if (data.developmentHint === 'DEV_CONSOLE_CODE') {
          setSuccess(t('auth.codeSentDev'));
        } else {
          setSuccess(t('auth.codeSent'));
        }
        return;
      }

      if (response.status === 409) {
        setError(t('auth.emailExists'));
      } else if (response.status === 429) {
        setError(t('auth.codeRateLimit'));
      } else if (data.error === 'SMTP_NOT_CONFIGURED') {
        setError(t('auth.smtpNotConfigured'));
      } else if (data.error === 'SMTP_CONNECTION_FAILED') {
        setError(t('auth.smtpConnectionFailed'));
      } else if (data.error === 'Invalid email') {
        setError(t('cart.invalidEmail'));
      } else {
        setError(t('auth.codeSendError'));
      }
    } catch {
      setError(t('auth.codeSendError'));
    } finally {
      setIsSendingCode(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!codeSent) {
      setError(t('auth.requestCodeFirst'));
      return;
    }

    if (!formData.verificationCode.trim()) {
      setError(t('auth.enterVerificationCode'));
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError(t('auth.passwordMismatch'));
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await router.push('/profile');
        return;
      }

      const data = await response.json().catch(() => ({}));
      if (response.status === 409) {
        setError(t('auth.emailExists'));
      } else if (data.error === 'Passwords do not match') {
        setError(t('auth.passwordMismatch'));
      } else if (data.error === 'Password must be at least 6 characters') {
        setError(t('auth.passwordTooShort'));
      } else if (
        data.error === 'Invalid verification code' ||
        data.error === 'Verification code not found. Request a new code.'
      ) {
        setError(t('auth.invalidVerificationCode'));
      } else if (data.error === 'Verification code expired') {
        setError(t('auth.verificationCodeExpired'));
      } else if (data.error === 'Verification code is required') {
        setError(t('auth.enterVerificationCode'));
      } else if (typeof data.details === 'string' && data.details.includes('chunks')) {
        setError(t('auth.serverCacheError'));
      } else {
        setError(t('auth.registerError'));
      }
    } catch {
      setError(t('auth.registerError'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Seo titleKey="auth.registerTitle" />
      <Layout>
        <div className="container-custom py-12">
          <div className="max-w-md mx-auto card p-8">
            <h1 className="text-2xl font-bold text-japanese-black mb-2">
              {t('auth.registerTitle')}
            </h1>
            <p className="text-gray-600 mb-6">{t('auth.registerSubtitle')}</p>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-800 border border-red-200 text-sm">
                {error}
              </div>
            )}

            {success && (
              <div className="mb-4 p-3 rounded-lg bg-green-50 text-green-800 border border-green-200 text-sm">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('auth.fullName')} *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="input-field"
                  required
                  autoComplete="name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="input-field flex-1 min-w-0"
                    required
                    autoComplete="email"
                  />
                  <button
                    type="button"
                    onClick={handleSendCode}
                    disabled={isSendingCode || !formData.email.trim()}
                    className="btn-secondary shrink-0 px-3 text-sm whitespace-nowrap disabled:opacity-50"
                  >
                    {isSendingCode ? t('auth.sendingCode') : t('auth.sendCode')}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('auth.verificationCode')} *
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  value={formData.verificationCode}
                  onChange={(e) =>
                    handleChange('verificationCode', e.target.value.replace(/\D/g, ''))
                  }
                  className="input-field tracking-widest text-center text-lg font-mono"
                  placeholder="000000"
                  required
                  autoComplete="one-time-code"
                />
                <p className="mt-1 text-xs text-gray-500">{t('auth.verificationCodeHint')}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('auth.phone')}
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="input-field"
                  autoComplete="tel"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('auth.password')} *
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  className="input-field"
                  required
                  minLength={6}
                  autoComplete="new-password"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('auth.confirmPassword')} *
                </label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  className="input-field"
                  required
                  minLength={6}
                  autoComplete="new-password"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !codeSent}
                className="btn-primary w-full flex items-center justify-center space-x-2 disabled:bg-gray-400"
              >
                <UserPlus size={20} />
                <span>
                  {isSubmitting ? t('auth.registering') : t('auth.registerButton')}
                </span>
              </button>
            </form>

            <p className="mt-6 text-sm text-gray-600 text-center">
              {t('auth.haveAccount')}{' '}
              <Link href="/login" className="text-japanese-red hover:underline font-medium">
                {t('auth.loginButton')}
              </Link>
            </p>
          </div>
        </div>
      </Layout>
    </>
  );
};

export const getStaticProps = withCommonGSP();

export default RegisterPage;
