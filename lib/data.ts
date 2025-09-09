import { Product, Category, Brand } from '@/types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Средства для одежды',
    slug: 'clothing-care',
    image: '/categories/clothes-care.jpg',
    description: 'Средства для стирки и ухода за одеждой',
    productCount: 25
  },
  {
    id: '2',
    name: 'БАДы',
    slug: 'supplements',
    image: '/categories/supplements.jpg',
    description: 'Биологически активные добавки',
    productCount: 18
  },
  {
    id: '3',
    name: 'Хозяйственные товары',
    slug: 'household',
    image: '/categories/household-goods.jpg',
    description: 'Товары для дома и быта',
    productCount: 32
  },
  {
    id: '4',
    name: 'Бытовая химия',
    slug: 'cleaning',
    image: '/categories/home-chem.jpg',
    description: 'Средства для уборки и чистки',
    productCount: 28
  },
  {
    id: '5',
    name: 'Гигиена полости рта',
    slug: 'oral-hygiene',
    image: '/categories/oral-care.jpg',
    description: 'Средства для ухода за зубами и деснами',
    productCount: 15
  },
  {
    id: '6',
    name: 'Личная гигиена',
    slug: 'personal-hygiene',
    image: '/categories/personal-care.jpg',
    description: 'Средства личной гигиены',
    productCount: 22
  },
  {
    id: '7',
    name: 'Красота и здоровье',
    slug: 'beauty-health',
    image: '/categories/beauty-health.jpg',
    description: 'Косметика и средства для здоровья',
    productCount: 35
  },
  {
    id: '8',
    name: 'Продукты питания',
    slug: 'food',
    image: '/categories/food.jpg',
    description: 'Японские продукты питания',
    productCount: 45
  }
];

export const brands: Brand[] = [
  { id: '1', name: 'Kao', productCount: 12 },
  { id: '2', name: 'Shiseido', productCount: 8 },
  { id: '3', name: 'Lion', productCount: 15 },
  { id: '4', name: 'P&G Japan', productCount: 10 },
  { id: '5', name: 'Unicharm', productCount: 6 },
  { id: '6', name: 'Kose', productCount: 9 },
  { id: '7', name: 'Kanebo', productCount: 7 },
  { id: '8', name: 'Muji', productCount: 14 }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Стиральный порошок Attack Zero',
    price: 850,
    originalPrice: 950,
    image: '/images/products/attack-zero.jpg',
    images: [
      '/images/products/attack-zero.jpg',
      '/images/products/attack-zero-2.jpg',
      '/images/products/attack-zero-3.jpg'
    ],
    description: 'Мощный стиральный порошок для белого и цветного белья. Эффективно удаляет пятна и сохраняет яркость цветов.',
    category: 'Средства для одежды',
    brand: 'Kao',
    inStock: true,
    rating: 4.5,
    reviews: 128,
    features: [
      'Удаляет 99% бактерий',
      'Подходит для всех типов тканей',
      'Экономичный расход',
      'Без фосфатов'
    ],
    specifications: {
      'Вес': '2.5 кг',
      'Тип': 'Стиральный порошок',
      'Для': 'Белое и цветное белье',
      'Страна': 'Япония'
    }
  },
  {
    id: '2',
    name: 'Витамины DHC',
    price: 1200,
    image: '/images/products/dhc-vitamins.jpg',
    description: 'Комплекс витаминов группы B для поддержания энергии и здоровья нервной системы.',
    category: 'БАДы',
    brand: 'DHC',
    inStock: true,
    rating: 4.8,
    reviews: 89,
    features: [
      'Высокая биодоступность',
      'Без искусственных добавок',
      'Удобная упаковка',
      'Клинически протестировано'
    ]
  },
  {
    id: '3',
    name: 'Очиститель для ванной Kao',
    price: 450,
    image: '/images/products/kao-bath-cleaner.jpg',
    description: 'Эффективное средство для очистки ванной комнаты. Удаляет известковый налет и бактерии.',
    category: 'Бытовая химия',
    brand: 'Kao',
    inStock: true,
    rating: 4.3,
    reviews: 67,
    features: [
      'Быстрое действие',
      'Приятный аромат',
      'Экономичный расход',
      'Безопасно для поверхностей'
    ]
  },
  {
    id: '4',
    name: 'Зубная паста Lion',
    price: 320,
    image: '/images/products/lion-toothpaste.jpg',
    description: 'Зубная паста с фтором для защиты от кариеса и укрепления эмали.',
    category: 'Гигиена полости рта',
    brand: 'Lion',
    inStock: true,
    rating: 4.6,
    reviews: 156,
    features: [
      'Защита от кариеса',
      'Укрепление эмали',
      'Свежее дыхание',
      'Мягкая формула'
    ]
  },
  {
    id: '5',
    name: 'Крем для лица Shiseido',
    price: 2800,
    image: '/images/products/shiseido-cream.jpg',
    description: 'Увлажняющий крем для лица с гиалуроновой кислотой. Подходит для всех типов кожи.',
    category: 'Красота и здоровье',
    brand: 'Shiseido',
    inStock: true,
    rating: 4.7,
    reviews: 203,
    features: [
      'Гиалуроновая кислота',
      'Интенсивное увлажнение',
      'Антивозрастной эффект',
      'Подходит для всех типов кожи'
    ]
  },
  {
    id: '6',
    name: 'Зеленый чай Sencha',
    price: 680,
    image: '/images/products/sencha-tea.jpg',
    description: 'Премиальный японский зеленый чай сенча. Свежий аромат и нежный вкус.',
    category: 'Продукты питания',
    brand: 'Ito En',
    inStock: true,
    rating: 4.9,
    reviews: 89,
    features: [
      'Премиальное качество',
      'Свежий аромат',
      'Богат антиоксидантами',
      'Традиционная обработка'
    ]
  },
  {
    id: '7',
    name: 'Шампунь для волос Kao',
    price: 750,
    image: '/images/products/kao-shampoo.jpg',
    description: 'Восстанавливающий шампунь для поврежденных волос с кератином.',
    category: 'Личная гигиена',
    brand: 'Kao',
    inStock: true,
    rating: 4.4,
    reviews: 112,
    features: [
      'Восстановление структуры',
      'Кератиновый комплекс',
      'Подходит для окрашенных волос',
      'Без сульфатов'
    ]
  },
  {
    id: '8',
    name: 'Средство для мытья посуды Lion',
    price: 380,
    image: '/images/products/lion-dish-soap.jpg',
    description: 'Эффективное средство для мытья посуды. Легко смывается и не оставляет разводов.',
    category: 'Хозяйственные товары',
    brand: 'Lion',
    inStock: true,
    rating: 4.2,
    reviews: 78,
    features: [
      'Эффективное обезжиривание',
      'Легко смывается',
      'Экономичный расход',
      'Безопасно для рук'
    ]
  }
];

export const getProductsByCategory = (categorySlug: string): Product[] => {
  const category = categories.find(cat => cat.slug === categorySlug);
  if (!category) return [];
  return products.filter(product => product.category === category.name);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.brand.toLowerCase().includes(lowercaseQuery)
  );
};
