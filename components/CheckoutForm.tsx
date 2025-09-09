import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'next-i18next';
import { Cart } from '@/types';
import { CreditCard, MapPin, User, Phone, Mail } from 'lucide-react';

interface CheckoutFormProps {
  cart: Cart;
  onSubmit: (data: CheckoutFormData) => void;
}

interface CheckoutFormData {
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  delivery: {
    address: string;
    city: string;
    postalCode: string;
    notes?: string;
  };
  payment: {
    method: 'card' | 'cash' | 'bank_transfer';
  };
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({ cart, onSubmit }) => {
  const { t } = useTranslation('common');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<CheckoutFormData>({
    defaultValues: {
      payment: {
        method: 'card',
      },
    },
  });

  const paymentMethod = watch('payment.method');

  const onFormSubmit = async (data: CheckoutFormData) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Checkout Form */}
        <div className="space-y-8">
          <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
            {/* Customer Information */}
            <div className="card p-6">
              <h2 className="text-xl font-semibold text-japanese-black mb-4 flex items-center">
                <User className="mr-2" size={20} />
                {t('cart.contactInfo')}
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('profile.fullName')} *
                  </label>
                  <input
                    {...register('customer.name', { required: t('cart.enterName') })}
                    className="input-field"
                    placeholder={t('cart.fullNamePlaceholder')}
                  />
                  {errors.customer?.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.customer.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    {...register('customer.email', {
                      required: t('cart.enterEmail'),
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: t('cart.invalidEmail'),
                      },
                    })}
                    type="email"
                    className="input-field"
                    placeholder="ivan@example.com"
                  />
                  {errors.customer?.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.customer.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('profile.phone')} *
                  </label>
                  <input
                    {...register('customer.phone', { required: t('cart.enterPhone') })}
                    type="tel"
                    className="input-field"
                    placeholder="+7 (999) 123-45-67"
                  />
                  {errors.customer?.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.customer.phone.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Delivery Information */}
            <div className="card p-6">
              <h2 className="text-xl font-semibold text-japanese-black mb-4 flex items-center">
                <MapPin className="mr-2" size={20} />
                {t('cart.deliveryAddress')}
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('profile.address')} *
                  </label>
                  <input
                    {...register('delivery.address', { required: t('cart.enterAddress') })}
                    className="input-field"
                    placeholder={t('cart.addressPlaceholder')}
                  />
                  {errors.delivery?.address && (
                    <p className="text-red-500 text-sm mt-1">{errors.delivery.address.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {t('profile.city')} *
                    </label>
                    <input
                      {...register('delivery.city', { required: t('cart.enterCity') })}
                      className="input-field"
                      placeholder={t('cart.cityPlaceholder')}
                    />
                    {errors.delivery?.city && (
                      <p className="text-red-500 text-sm mt-1">{errors.delivery.city.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {t('cart.postalCode')}
                    </label>
                    <input
                      {...register('delivery.postalCode')}
                      className="input-field"
                      placeholder="123456"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('cart.orderComment')}
                  </label>
                  <textarea
                    {...register('delivery.notes')}
                    className="input-field"
                    rows={3}
                    placeholder={t('cart.orderCommentPlaceholder')}
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="card p-6">
              <h2 className="text-xl font-semibold text-japanese-black mb-4 flex items-center">
                <CreditCard className="mr-2" size={20} />
                {t('cart.paymentMethod')}
              </h2>
              
              <div className="space-y-3">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    {...register('payment.method')}
                    type="radio"
                    value="card"
                    className="w-4 h-4 text-japanese-red border-gray-300 focus:ring-japanese-red"
                  />
                  <div>
                    <span className="font-medium">{t('cart.cardPayment')}</span>
                    <p className="text-sm text-gray-500">{t('cart.cardPaymentDesc')}</p>
                  </div>
                </label>

                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    {...register('payment.method')}
                    type="radio"
                    value="cash"
                    className="w-4 h-4 text-japanese-red border-gray-300 focus:ring-japanese-red"
                  />
                  <div>
                    <span className="font-medium">{t('cart.cashPayment')}</span>
                    <p className="text-sm text-gray-500">{t('cart.cashPaymentDesc')}</p>
                  </div>
                </label>

                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    {...register('payment.method')}
                    type="radio"
                    value="bank_transfer"
                    className="w-4 h-4 text-japanese-red border-gray-300 focus:ring-japanese-red"
                  />
                  <div>
                    <span className="font-medium">{t('cart.bankTransfer')}</span>
                    <p className="text-sm text-gray-500">{t('cart.bankTransferDesc')}</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || cart.items.length === 0}
              className="w-full btn-primary py-4 text-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isSubmitting ? t('cart.processingOrder') : t('cart.placeOrder')}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <div className="card p-6 sticky top-4">
            <h2 className="text-xl font-semibold text-japanese-black mb-4">
              {t('cart.yourOrder')}
            </h2>
            
            {/* Order Items */}
            <div className="space-y-3 mb-6">
              {cart.items.map((item) => (
                <div key={item.product.id} className="flex justify-between items-center">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-japanese-black line-clamp-1">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {item.quantity} × {formatPrice(item.product.price)}
                    </p>
                  </div>
                  <p className="font-medium text-japanese-black">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            {/* Order Totals */}
            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">{t('cart.items')} ({cart.itemCount})</span>
                <span className="text-gray-600">{formatPrice(cart.total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">{t('cart.delivery')}</span>
                <span className="text-gray-600">{t('cart.free')}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold border-t border-gray-200 pt-2">
                <span>{t('cart.total')}</span>
                <span className="text-japanese-red">{formatPrice(cart.total)}</span>
              </div>
            </div>
          </div>

          {/* Security Info */}
          <div className="card p-6 bg-gray-50">
            <h3 className="font-semibold text-japanese-black mb-2">{t('cart.security')}</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• {t('cart.sslEncryption')}</li>
              <li>• {t('cart.dataProtection')}</li>
              <li>• {t('cart.securePayments')}</li>
              <li>• {t('cart.returnGuarantee')}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;

