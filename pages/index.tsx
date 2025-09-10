import React from 'react';
import { GetStaticProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import Layout from '@/components/Layout';
import ProductCard from '@/components/ProductCard';
import CategoriesGrid from '@/components/CategoriesGrid';
import { products } from '@/lib/data';
import { Product } from '@/types';
import { ArrowRight, Star, Truck, Shield, Headphones } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface HomePageProps {
  featuredProducts: Product[];
}

const HomePage: React.FC<HomePageProps> = ({ featuredProducts }) => {
  const { t } = useTranslation('common');

  const handleAddToCart = (product: Product) => {
    // TODO: Implement add to cart functionality
    console.log('Adding to cart:', product.name);
  };

  const handleAddToWishlist = (product: Product) => {
    // TODO: Implement add to wishlist functionality
    console.log('Adding to wishlist:', product.name);
  };

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-japanese-red to-red-600 text-white py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                {t('hero.title')}
                <span className="block text-red-200">{t('hero.subtitle')}</span>
              </h1>
              <p className="text-xl text-red-100 leading-relaxed">
                {t('hero.description')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/catalog" className="btn-primary bg-white text-japanese-red hover:bg-gray-100 flex items-center space-x-2">
                  <span>{t('hero.catalogButton')}</span>
                  <ArrowRight size={20} />
                </Link>
                <Link href="/about" className="btn-secondary border-white text-japanese-red bg-white hover:bg-japanese-red hover:text-white">
                  {t('hero.aboutButton')}
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square relative">
              <Image
                src="/categories/main-logo.png"
                alt="Японские товары"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover rounded-lg shadow-2xl"
                priority
              />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-japanese-red rounded-full flex items-center justify-center mx-auto">
                <Truck className="text-white" size={24} />
              </div>
              <h3 className="text-lg font-semibold">{t('features.delivery')}</h3>
              <p className="text-gray-600">{t('features.deliveryDesc')}</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-japanese-red rounded-full flex items-center justify-center mx-auto">
                <Shield className="text-white" size={24} />
              </div>
              <h3 className="text-lg font-semibold">{t('features.original')}</h3>
              <p className="text-gray-600">{t('features.originalDesc')}</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-japanese-red rounded-full flex items-center justify-center mx-auto">
                <Star className="text-white" size={24} />
              </div>
              <h3 className="text-lg font-semibold">{t('features.quality')}</h3>
              <p className="text-gray-600">{t('features.qualityDesc')}</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-japanese-red rounded-full flex items-center justify-center mx-auto">
                <Headphones className="text-white" size={24} />
              </div>
              <h3 className="text-lg font-semibold">{t('features.support')}</h3>
              <p className="text-gray-600">{t('features.supportDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">{t('categories.title')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('categories.description')}
            </p>
          </div>
          
          <CategoriesGrid />
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="section-title">{t('products.title')}</h2>
              <p className="text-gray-600">{t('products.description')}</p>
            </div>
            <Link
              href="/catalog"
              className="btn-secondary flex items-center space-x-2"
            >
              {t('products.allProducts')}
              <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-japanese-black text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">{t('newsletter.title')}</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            {t('newsletter.description')}
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder={t('newsletter.placeholder')}
              className="flex-1 px-4 py-3 rounded-lg text-japanese-black focus:outline-none focus:ring-2 focus:ring-japanese-red"
            />
            <button className="btn-primary">
              {t('newsletter.subscribe')}
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  // Get featured products (first 8 products)
  const featuredProducts = products.slice(0, 8);

  return {
    props: {
      featuredProducts,
      ...(await serverSideTranslations(locale ?? 'ru', ['common'])),
    },
  };
};

export default HomePage;
