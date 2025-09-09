import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { categories } from '@/lib/data';

const CategoriesStrip: React.FC = () => {
  return (
    <div className="bg-white border-b border-gray-100 md:hidden">
      <div className="container-custom">
        <div className="flex gap-4 overflow-x-auto no-scrollbar px-4 py-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/catalog?category=${category.slug}`}
              className="flex-shrink-0 flex flex-col items-center text-sm group"
            >
              <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-gray-200 shadow-sm group-hover:border-japanese-red transition-colors duration-200">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-200"
                  sizes="64px"
                />
              </div>
              <span className="mt-2 text-xs text-gray-700 group-hover:text-japanese-red transition-colors duration-200 text-center max-w-16 leading-tight">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoriesStrip;
