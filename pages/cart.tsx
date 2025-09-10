import React, { useState } from 'react';
import { GetStaticProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import Layout from '@/components/Layout';
import CartItem from '@/components/CartItem';
import CheckoutForm from '@/components/CheckoutForm';
import { Cart, CartItem as CartItemType } from '@/types';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface CartPageProps {
  // Props will be added when implementing cart state management
}

const CartPage: React.FC<CartPageProps> = () => {
  const { t } = useTranslation('common');
  const [cart, setCart] = useState<Cart>({
    items: [
      // Mock data - in real app this would come from state management
      {
        product: {
          id: '1',
          name: 'Стиральный порошок Attack Zero',
          price: 850,
          originalPrice: 950,
          image: '/images/products/attack-zero.jpg',
          description: 'Мощный стиральный порошок для белого и цветного белья.',
          category: 'Средства для одежды',
          brand: 'Kao',
          inStock: true,
          rating: 4.5,
          reviews: 128,
        },
        quantity: 2,
      },
      {
        product: {
          id: '2',
          name: 'Витамины DHC',
          price: 1200,
          image: '/images/products/dhc-vitamins.jpg',
          description: 'Комплекс витаминов группы B для поддержания энергии.',
          category: 'БАДы',
          brand: 'DHC',
          inStock: true,
          rating: 4.8,
          reviews: 89,
        },
        quantity: 1,
      },
    ],
    total: 2900,
    itemCount: 3,
  });

  const [isCheckout, setIsCheckout] = useState(false);

  const updateQuantity = (productId: string, quantity: number) => {
    setCart(prevCart => {
      const updatedItems = prevCart.items.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      ).filter(item => item.quantity > 0);

      const total = updatedItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      const itemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0);

      return {
        items: updatedItems,
        total,
        itemCount,
      };
    });
  };

  const removeItem = (productId: string) => {
    setCart(prevCart => {
      const updatedItems = prevCart.items.filter(item => item.product.id !== productId);
      const total = updatedItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      const itemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0);

      return {
        items: updatedItems,
        total,
        itemCount,
      };
    });
  };

  const handleCheckout = async (checkoutData: any) => {
    // TODO: Implement checkout logic
    console.log('Checkout data:', checkoutData);
    console.log('Cart:', cart);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // In real app, redirect to success page
    alert(t('cart.orderSuccess'));
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (isCheckout) {
    return (
      <Layout
        title={`${t('cart.checkout')} - ${t('title')}`}
        description={t('cart.checkoutDescription')}
      >
        <div className="container-custom py-8">
          <div className="mb-8">
            <button
              onClick={() => setIsCheckout(false)}
              className="flex items-center space-x-2 text-gray-600 hover:text-japanese-red transition-colors mb-4"
            >
              <ArrowLeft size={20} />
              <span>{t('cart.backToCart')}</span>
            </button>
            <h1 className="text-3xl font-bold text-japanese-black">{t('cart.checkout')}</h1>
          </div>

          <CheckoutForm cart={cart} onSubmit={handleCheckout} />
        </div>
      </Layout>
    );
  }

  return (
    <Layout
      title={`${t('cart.title')} - ${t('title')}`}
      description={t('cart.description')}
    >
      <div className="container-custom py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-japanese-black mb-2">{t('cart.title')}</h1>
          <p className="text-gray-600">
            {cart.itemCount} {cart.itemCount === 1 ? t('cart.item') : t('cart.items')} {t('cart.totalAmount')} {formatPrice(cart.total)}
          </p>
        </div>

        {cart.items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.items.map((item) => (
                <CartItem
                  key={item.product.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemoveItem={removeItem}
                />
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="card p-6 sticky top-4">
                <h2 className="text-xl font-semibold text-japanese-black mb-4">
                  Итого
                </h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Товары ({cart.itemCount})</span>
                    <span className="font-medium">{formatPrice(cart.total)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Доставка</span>
                    <span className="text-green-600 font-medium">Бесплатно</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>К оплате</span>
                      <span className="text-japanese-red">{formatPrice(cart.total)}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setIsCheckout(true)}
                  className="w-full btn-primary flex items-center justify-center space-x-2 py-3"
                >
                  <ShoppingCart size={20} />
                  <span>Оформить заказ</span>
                </button>

                <Link
                  href="/catalog"
                  className="w-full btn-secondary mt-3 text-center block"
                >
                  Продолжить покупки
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* Empty Cart */
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart size={48} className="text-gray-400" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-600 mb-4">
              Ваша корзина пуста
            </h2>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              Добавьте товары в корзину, чтобы оформить заказ
            </p>
            <Link href="/catalog" className="btn-primary">
              Перейти в каталог
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
};

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? 'ru', ['common'])),
    },
  };
};

export default CartPage;
