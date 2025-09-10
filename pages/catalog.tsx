import React, { useState, useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { withCommonGSSP } from '@/lib/withCommonTranslations';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import ProductCard from '@/components/ProductCard';
import ProductFilters from '@/components/ProductFilters';
import { products, categories, brands } from '@/lib/data';
import { Product, FilterOptions, SearchParams } from '@/types';
import { Grid, List, SlidersHorizontal, SortAsc } from 'lucide-react';
type SortBy = NonNullable<SearchParams['sortBy']>;

interface CatalogPageProps {
  initialProducts: Product[];
  searchParams: SearchParams;
}

const CatalogPage: React.FC<CatalogPageProps> = ({ initialProducts, searchParams }) => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>(initialProducts);
  const [filters, setFilters] = useState<FilterOptions>({
    categories: searchParams.category ? [searchParams.category] : [],
    brands: searchParams.brand ? [searchParams.brand] : [],
    priceRange: {
      min: searchParams.minPrice ?? 0,
      max: searchParams.maxPrice ?? 10000,
    },
    inStock: false,
  });
  const [sortBy, setSortBy] = useState<SortBy>(searchParams.sortBy ?? 'name-asc');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort products
  useEffect(() => {
    let filteredProducts = [...products];

    // Apply search query
    const q = searchParams.query ?? "";
    if (q) {
      const query = q.toLowerCase();
      filteredProducts = filteredProducts.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query)
      );
    }

    // Apply category filter
    if (filters.categories.length > 0) {
      const selectedCategories = categories
        .filter(cat => filters.categories.includes(cat.id))
        .map(cat => cat.name);
      filteredProducts = filteredProducts.filter(product =>
        selectedCategories.includes(product.category)
      );
    }

    // Apply brand filter
    if (filters.brands.length > 0) {
      const selectedBrands = brands
        .filter(brand => filters.brands.includes(brand.id))
        .map(brand => brand.name);
      filteredProducts = filteredProducts.filter(product =>
        selectedBrands.includes(product.brand)
      );
    }

    // Apply price filter
    filteredProducts = filteredProducts.filter(product =>
      product.price >= filters.priceRange.min &&
      product.price <= filters.priceRange.max
    );

    // Apply stock filter
    if (filters.inStock) {
      filteredProducts = filteredProducts.filter(product => product.inStock);
    }

    // Apply sorting
    filteredProducts.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        default:
          return 0;
      }
    });

    setDisplayedProducts(filteredProducts);
  }, [filters, sortBy, searchParams.query]);

  const handleFiltersChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      categories: [],
      brands: [],
      priceRange: { min: 0, max: 10000 },
      inStock: false,
    });
  };

  const handleAddToCart = (product: Product) => {
    // TODO: Implement add to cart functionality
    console.log('Adding to cart:', product.name);
  };

  const handleAddToWishlist = (product: Product) => {
    // TODO: Implement add to wishlist functionality
    console.log('Adding to wishlist:', product.name);
  };

  const getSortLabel = (sort: SearchParams['sortBy']) => {
    switch (sort) {
      case 'price-asc': return t('catalog.priceLow');
      case 'price-desc': return t('catalog.priceHigh');
      case 'name-asc': return t('catalog.nameAsc');
      case 'name-desc': return t('catalog.nameDesc');
      case 'rating': return t('catalog.rating');
      default: return t('catalog.default');
    }
  };

  return (
    <>
      <Seo titleKey="catalog.title" />
      <Layout>
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-japanese-black mb-2">{t('catalog.title')}</h1>
          <p className="text-gray-600">
            {t('catalog.foundProducts')}: {displayedProducts.length}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="lg:block hidden">
              <ProductFilters
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onClearFilters={handleClearFilters}
              />
            </div>
            
            {/* Mobile Filters */}
            <div className="lg:hidden">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="w-full btn-secondary flex items-center justify-center space-x-2 mb-4"
              >
                <SlidersHorizontal size={20} />
                <span>{t('catalog.filtersButton')}</span>
              </button>
              
              {showFilters && (
                <div className="mb-4">
                  <ProductFilters
                    filters={filters}
                    onFiltersChange={handleFiltersChange}
                    onClearFilters={handleClearFilters}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Products Section */}
          <div className="lg:w-3/4">
            {/* Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div className="flex items-center space-x-4">
                {/* View Mode Toggle */}
                <div className="flex border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-japanese-red text-white' : 'text-gray-600'}`}
                  >
                    <Grid size={20} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-japanese-red text-white' : 'text-gray-600'}`}
                  >
                    <List size={20} />
                  </button>
                </div>
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center space-x-2">
                <SortAsc size={20} className="text-gray-500" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortBy)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-japanese-red focus:border-transparent outline-none"
                >
                  <option value="name-asc">{t('catalog.nameAscending')}</option>
                  <option value="name-desc">{t('catalog.nameDescending')}</option>
                  <option value="price-asc">{t('catalog.priceAscending')}</option>
                  <option value="price-desc">{t('catalog.priceDescending')}</option>
                  <option value="rating">{t('catalog.byRating')}</option>
                </select>
              </div>
            </div>

            {/* Products Grid/List */}
            {displayedProducts.length > 0 ? (
              <div className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-4'
              }>
                {displayedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onAddToWishlist={handleAddToWishlist}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Grid size={64} className="mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  {t('catalog.noProductsFound')}
                </h3>
                <p className="text-gray-500 mb-6">
                  {t('catalog.tryChangeFilters')}
                </p>
                <button
                  onClick={handleClearFilters}
                  className="btn-primary"
                >
                  {t('catalog.clearFilters')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
    </>
  );
};

export const getServerSideProps = withCommonGSSP<{ initialProducts: Product[], searchParams: SearchParams }>(async ({ query }) => {
  // Normalize query parameters to avoid serialization errors
  const q = typeof query.search === "string" ? query.search : null;
  const category = Array.isArray(query.category) 
    ? query.category 
    : (query.category ? [query.category] : []);
  const brand = Array.isArray(query.brand) 
    ? query.brand 
    : (query.brand ? [query.brand] : []);
  const minPrice = query.minPrice ? Number(query.minPrice) : null;
  const maxPrice = query.maxPrice ? Number(query.maxPrice) : null;
  const sortBy = typeof query.sortBy === "string" ? query.sortBy as SearchParams['sortBy'] : null;
  const page = Number((Array.isArray(query.page) ? query.page[0] : query.page) ?? 1) || 1;

  const searchParams: SearchParams = {
    query: q,
    category: category.length > 0 ? category[0] : null,
    brand: brand.length > 0 ? brand[0] : null,
    minPrice: minPrice,
    maxPrice: maxPrice,
    sortBy: sortBy,
    page,
  };

  return {
    props: {
      initialProducts: products,
      searchParams,
    },
  };
});

export default CatalogPage;
