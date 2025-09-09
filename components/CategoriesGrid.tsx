import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslation } from 'next-i18next';
import { categories } from '@/lib/data';

const CategoriesGrid: React.FC = () => {
  const { t } = useTranslation('common');
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/catalog?category=${category.slug}`}
          className="group rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300"
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 25vw"
              className="object-cover transition-transform duration-300 group-hover:scale-110"
            />
          </div>
          <div className="p-4">
            <h3 className="font-semibold text-japanese-black group-hover:text-japanese-red transition-colors duration-200">
              {category.name}
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              {category.productCount} {t('categories.productsCount')}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default CategoriesGrid;
