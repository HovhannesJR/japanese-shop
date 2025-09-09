import React, { useState } from 'react';
import { useTranslation } from 'next-i18next';
import { FilterOptions, Brand } from '@/types';
import { categories, brands } from '@/lib/data';
import { X, ChevronDown, ChevronUp } from 'lucide-react';

interface ProductFiltersProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  onClearFilters: () => void;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  onFiltersChange,
  onClearFilters,
}) => {
  const { t } = useTranslation('common');
  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    price: true,
    brands: true,
    availability: true,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    const newCategories = checked
      ? [...filters.categories, categoryId]
      : filters.categories.filter(id => id !== categoryId);
    
    onFiltersChange({
      ...filters,
      categories: newCategories,
    });
  };

  const handleBrandChange = (brandId: string, checked: boolean) => {
    const newBrands = checked
      ? [...filters.brands, brandId]
      : filters.brands.filter(id => id !== brandId);
    
    onFiltersChange({
      ...filters,
      brands: newBrands,
    });
  };

  const handlePriceChange = (field: 'min' | 'max', value: number) => {
    onFiltersChange({
      ...filters,
      priceRange: {
        ...filters.priceRange,
        [field]: value,
      },
    });
  };

  const handleStockChange = (checked: boolean) => {
    onFiltersChange({
      ...filters,
      inStock: checked,
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const FilterSection: React.FC<{
    title: string;
    section: keyof typeof expandedSections;
    children: React.ReactNode;
  }> = ({ title, section, children }) => (
    <div className="border-b border-gray-200 pb-4 mb-4">
      <button
        onClick={() => toggleSection(section)}
        className="flex items-center justify-between w-full text-left font-medium text-japanese-black mb-3"
      >
        <span>{title}</span>
        {expandedSections[section] ? (
          <ChevronUp size={20} />
        ) : (
          <ChevronDown size={20} />
        )}
      </button>
      {expandedSections[section] && children}
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-japanese-black">{t('catalog.filters')}</h3>
        <button
          onClick={onClearFilters}
          className="text-sm text-japanese-red hover:text-red-700 flex items-center space-x-1"
        >
          <X size={16} />
          <span>{t('catalog.clear')}</span>
        </button>
      </div>

      {/* Categories */}
      <FilterSection title={t('catalog.category')} section="categories">
        <div className="space-y-2">
          {categories.map((category) => (
            <label key={category.id} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.categories.includes(category.id)}
                onChange={(e) => handleCategoryChange(category.id, e.target.checked)}
                className="w-4 h-4 text-japanese-red border-gray-300 rounded focus:ring-japanese-red"
              />
              <span className="text-sm text-gray-700">{category.name}</span>
              <span className="text-xs text-gray-500">({category.productCount})</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title={t('catalog.price')} section="price">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <input
              type="number"
              placeholder={t('catalog.priceFrom')}
              value={filters.priceRange.min || ''}
              onChange={(e) => handlePriceChange('min', Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-japanese-red focus:border-transparent"
            />
            <span className="text-gray-500">—</span>
            <input
              type="number"
              placeholder={t('catalog.priceTo')}
              value={filters.priceRange.max || ''}
              onChange={(e) => handlePriceChange('max', Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-japanese-red focus:border-transparent"
            />
          </div>
          
          {/* Price Range Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>{formatPrice(filters.priceRange.min)}</span>
              <span>{formatPrice(filters.priceRange.max)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="10000"
              value={filters.priceRange.max}
              onChange={(e) => handlePriceChange('max', Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
        </div>
      </FilterSection>

      {/* Brands */}
      <FilterSection title={t('catalog.brands')} section="brands">
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {brands.map((brand) => (
            <label key={brand.id} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.brands.includes(brand.id)}
                onChange={(e) => handleBrandChange(brand.id, e.target.checked)}
                className="w-4 h-4 text-japanese-red border-gray-300 rounded focus:ring-japanese-red"
              />
              <span className="text-sm text-gray-700">{brand.name}</span>
              <span className="text-xs text-gray-500">({brand.productCount})</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Availability */}
      <FilterSection title={t('catalog.availability')} section="availability">
        <label className="flex items-center space-x-3 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStock}
            onChange={(e) => handleStockChange(e.target.checked)}
            className="w-4 h-4 text-japanese-red border-gray-300 rounded focus:ring-japanese-red"
          />
          <span className="text-sm text-gray-700">{t('catalog.inStockOnly')}</span>
        </label>
      </FilterSection>
    </div>
  );
};

export default ProductFilters;

