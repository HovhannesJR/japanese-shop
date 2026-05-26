import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { Search, ShoppingCart, Menu, X, User, LogOut } from 'lucide-react';
import CategoriesStrip from './CategoriesStrip';
import LanguageToggle from './LanguageToggle';
import { useAuth } from '@/lib/useAuth';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const router = useRouter();
  const { t } = useTranslation('common');
  const { isAuthenticated, logout } = useAuth();

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
    } finally {
      setIsLoggingOut(false);
      setIsMenuOpen(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/catalog?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const navigation = [
    { name: t('navigation.home'), href: '/' },
    { name: t('navigation.catalog'), href: '/catalog' },
    { name: t('navigation.about'), href: '/about' },
    { name: t('navigation.contacts'), href: '/contacts' },
  ];

  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="container-custom">
        <div className="flex items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-12 h-12 rounded-full overflow-hidden">
              <Image 
                src="/categories/favicon-logo.png" 
                alt="Nippon Logo" 
                width={48} 
                height={48} 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xl font-bold text-japanese-black">{t('storeName')}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4 ml-16">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-gray-700 hover:text-japanese-red transition-colors duration-200 ${
                  router.pathname === item.href ? 'text-japanese-red font-medium' : ''
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="w-full relative">
              <input
                type="text"
                placeholder={t('search.placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-japanese-red focus:border-transparent outline-none"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-japanese-red transition-colors"
              >
                <Search size={20} />
              </button>
            </form>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4 ml-auto">
            <LanguageToggle />
            
            <Link href="/cart" className="relative p-2 text-gray-700 hover:text-japanese-red transition-colors">
              <ShoppingCart size={24} />
              <span className="absolute -top-1 -right-1 bg-japanese-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </Link>
            
            {isAuthenticated ? (
              <>
                <Link
                  href="/profile"
                  className={`p-2 transition-colors ${
                    router.pathname === '/profile'
                      ? 'text-japanese-red'
                      : 'text-gray-700 hover:text-japanese-red'
                  }`}
                  title={t('navigation.profile')}
                >
                  <User size={24} />
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="hidden md:flex items-center text-sm text-gray-600 hover:text-japanese-red transition-colors disabled:opacity-50"
                  title={t('auth.logout')}
                >
                  <LogOut size={18} className="mr-1" />
                  {t('auth.logout')}
                </button>
              </>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <Link
                  href="/login"
                  className={`text-sm font-medium transition-colors ${
                    router.pathname === '/login'
                      ? 'text-japanese-red'
                      : 'text-gray-700 hover:text-japanese-red'
                  }`}
                >
                  {t('auth.loginButton')}
                </Link>
                <Link href="/register" className="btn-primary text-sm py-1.5 px-3">
                  {t('auth.registerButton')}
                </Link>
              </div>
            )}

            {!isAuthenticated && (
              <Link
                href="/login"
                className={`md:hidden p-2 transition-colors ${
                  router.pathname === '/login' || router.pathname === '/register'
                    ? 'text-japanese-red'
                    : 'text-gray-700 hover:text-japanese-red'
                }`}
                title={t('auth.loginButton')}
              >
                <User size={24} />
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-japanese-red transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4">
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-gray-700 hover:text-japanese-red transition-colors duration-200 ${
                    router.pathname === item.href ? 'text-japanese-red font-medium' : ''
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              {isAuthenticated ? (
                <>
                  <Link
                    href="/profile"
                    className="text-gray-700 hover:text-japanese-red transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('navigation.profile')}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="text-left text-gray-700 hover:text-japanese-red transition-colors disabled:opacity-50"
                  >
                    {isLoggingOut ? t('auth.loggingOut') : t('auth.logout')}
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="text-gray-700 hover:text-japanese-red transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('auth.loginButton')}
                  </Link>
                  <Link
                    href="/register"
                    className="text-japanese-red font-medium hover:underline transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('auth.registerButton')}
                  </Link>
                </>
              )}
            </nav>
            
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mt-4 relative">
              <input
                type="text"
                placeholder={t('search.placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-japanese-red focus:border-transparent outline-none"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-japanese-red transition-colors"
              >
                <Search size={20} />
              </button>
            </form>
          </div>
        )}
        </div>
      </header>
      
      {/* Categories Strip */}
      <CategoriesStrip />
    </>
  );
};

export default Header;
