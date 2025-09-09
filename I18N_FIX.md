# Исправление ошибки next-i18next

## Проблема
Ошибка: "Default namespace not found at public/locales/ru/common.json"

## Решение

### 1. ✅ Файлы переводов перемещены в правильную директорию
```
public/locales/
├── ru/
│   └── common.json
└── en/
    └── common.json
```

### 2. ✅ Обновлен next-i18next.config.js
```javascript
module.exports = {
  i18n: {
    defaultLocale: 'ru',
    locales: ['ru', 'en'],
  },
  defaultNS: 'common',
  ns: ['common'],
  localePath: './public/locales',
  reloadOnPrerender: process.env.NODE_ENV === 'development',
}
```

### 3. ✅ Обновлен next.config.js
```javascript
const { i18n } = require('./next-i18next.config')

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  i18n,
  images: {
    domains: ['images.unsplash.com', 'via.placeholder.com'],
  },
}

module.exports = nextConfig
```

### 4. ✅ Обновлен pages/_app.tsx
```javascript
import type { AppProps } from 'next/app';
import { appWithTranslation } from 'next-i18next';
import nextI18NextConfig from '../next-i18next.config';
import '../styles/globals.css';

function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}

export default appWithTranslation(App, nextI18NextConfig);
```

### 5. ✅ Обновлены страницы для использования переводов
Все страницы теперь используют:
- `useTranslation('common')` для получения функции перевода
- `serverSideTranslations(locale, ['common'])` в getStaticProps/getServerSideProps

### 6. ✅ Очищена папка .next
```bash
rm -rf .next
```

## Структура файлов переводов

### public/locales/ru/common.json
```json
{
  "title": "Японский магазин",
  "navigation": {
    "home": "Главная",
    "catalog": "Каталог",
    "about": "О магазине",
    "contacts": "Контакты",
    "cart": "Корзина",
    "profile": "Профиль"
  },
  // ... остальные переводы
}
```

### public/locales/en/common.json
```json
{
  "title": "Japanese Store",
  "navigation": {
    "home": "Home",
    "catalog": "Catalog",
    "about": "About",
    "contacts": "Contacts",
    "cart": "Cart",
    "profile": "Profile"
  },
  // ... остальные переводы
}
```

## Использование переводов в компонентах

```javascript
import { useTranslation } from 'next-i18next';

const MyComponent = () => {
  const { t } = useTranslation('common');
  
  return (
    <div>
      <h1>{t('title')}</h1>
      <p>{t('navigation.home')}</p>
    </div>
  );
};
```

## Использование в getStaticProps/getServerSideProps

```javascript
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

export const getStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? 'ru', ['common'])),
    },
  };
};
```

## Запуск проекта

После исправления ошибки:

1. Установите зависимости (если еще не установлены):
   ```bash
   npm install
   ```

2. Запустите проект:
   ```bash
   npm run dev
   ```

3. Откройте браузер:
   ```
   http://localhost:3000
   ```

## Проверка работы переводов

- Русский: http://localhost:3000
- Английский: http://localhost:3000/en

Переключение языка происходит автоматически через Next.js i18n роутинг.

