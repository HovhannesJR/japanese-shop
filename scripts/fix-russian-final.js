const fs = require('fs');

// Complete Russian translations
const russianTranslations = {
  // Catalog
  "catalog.foundProducts": "Найдено товаров",
  "catalog.filters": "Фильтры", 
  "catalog.clear": "Сбросить",
  "catalog.category": "Категория",
  "catalog.price": "Цена",
  "catalog.availability": "Наличие",
  "catalog.brands": "Бренды",
  "catalog.byRating": "По рейтингу",
  "catalog.clearFilters": "Сбросить фильтры",
  "catalog.default": "По умолчанию",
  "catalog.filtersButton": "Фильтры",
  "catalog.inStockOnly": "Только в наличии",
  "catalog.nameAsc": "По алфавиту А-Я",
  "catalog.nameAscending": "По алфавиту А-Я",
  "catalog.nameDesc": "По алфавиту Я-А",
  "catalog.nameDescending": "По алфавиту Я-А",
  "catalog.noProductsFound": "Товары не найдены",
  "catalog.priceAscending": "Сначала дешевые",
  "catalog.priceDescending": "Сначала дорогие",
  "catalog.priceFrom": "Цена от",
  "catalog.priceHigh": "Сначала дорогие",
  "catalog.priceLow": "Сначала дешевые",
  "catalog.priceTo": "Цена до",
  "catalog.rating": "По рейтингу",
  "catalog.tryChangeFilters": "Попробуйте изменить фильтры",
  
  // Categories
  "categories.productsCount": "товаров",
  
  // Products
  "products.addToCart": "В корзину",
  "products.addToWishlist": "В избранное",
  "products.outOfStock": "Нет в наличии",
  
  // Product
  "product.addToCart": "В корзину",
  "product.backToCatalog": "Вернуться в каталог",
  "product.delivery": "Доставка",
  "product.deliveryTime": "2-3 дня",
  "product.description": "Описание",
  "product.features": "Особенности",
  "product.inStock": "В наличии",
  "product.notFound": "Товар не найден",
  "product.original": "Оригинал",
  "product.outOfStock": "Нет в наличии",
  "product.productReviews": "Отзывы о товаре",
  "product.quantity": "Количество",
  "product.return": "Возврат",
  "product.returnTime": "14 дней",
  "product.reviews": "отзывов",
  "product.reviewsComingSoon": "Отзывы скоро появятся",
  "product.specifications": "Характеристики",
  "product.warranty": "Гарантия",
  
  // Cart - additional
  "cart.addressPlaceholder": "Введите адрес",
  "cart.backToCart": "Вернуться в корзину",
  "cart.bankTransfer": "Банковский перевод",
  "cart.bankTransferDesc": "Оплата через банк",
  "cart.cardPayment": "Картой онлайн",
  "cart.cardPaymentDesc": "Visa, MasterCard",
  "cart.cashPayment": "Наличными",
  "cart.cashPaymentDesc": "При получении",
  "cart.checkoutDescription": "Оформление заказа",
  "cart.cityPlaceholder": "Введите город",
  "cart.contactInfo": "Контактная информация",
  "cart.dataProtection": "Защита данных",
  "cart.deliveryAddress": "Адрес доставки",
  "cart.description": "Корзина покупок",
  "cart.emptyCartDescription": "Ваша корзина пуста",
  "cart.emptyCartTitle": "Корзина пуста",
  "cart.enterAddress": "Введите адрес",
  "cart.enterCity": "Введите город",
  "cart.enterEmail": "Введите email",
  "cart.enterName": "Введите имя",
  "cart.enterPhone": "Введите телефон",
  "cart.fullNamePlaceholder": "ФИО",
  "cart.goToCatalog": "Перейти в каталог",
  "cart.invalidEmail": "Неверный email",
  "cart.item": "товар",
  "cart.orderComment": "Комментарий к заказу",
  "cart.orderCommentPlaceholder": "Дополнительные пожелания",
  "cart.orderSuccess": "Заказ оформлен",
  "cart.paymentMethod": "Способ оплаты",
  "cart.placeOrder": "Оформить заказ",
  "cart.postalCode": "Индекс",
  "cart.processingOrder": "Обработка заказа...",
  "cart.removeItem": "Удалить товар",
  "cart.returnGuarantee": "Гарантия возврата",
  "cart.securePayments": "Безопасные платежи",
  "cart.security": "Безопасность",
  "cart.sslEncryption": "SSL шифрование",
  "cart.total": "Итого",
  "cart.yourOrder": "Ваш заказ",
  
  // About - additional
  "about.aboutPageMetaDescription": "О японском магазине - качественные товары из Японии",
  "about.aboutPageMetaTitle": "О магазине - Японский магазин",
  "about.customerCare": "Забота о клиентах",
  "about.customerCareText": "Индивидуальный подход к каждому покупателю",
  "about.fastDelivery": "Быстрая доставка",
  "about.fastDeliveryDesc": "Доставляем по Еревану и регионам",
  "about.highRating": "Высокий рейтинг",
  "about.highRatingDesc": "Доверие тысяч клиентов",
  "about.innovation": "Инновации",
  "about.innovationText": "Новейшие японские технологии",
  "about.japaneseCulture": "Японская культура",
  "about.japaneseCultureText": "Традиции качества и совершенства",
  "about.missionDescription": "Привозить лучшие японские товары в Армению",
  "about.originalProducts": "Оригинальная продукция",
  "about.originalProductsDesc": "Только сертифицированные товары",
  "about.ourMission": "Наша миссия",
  "about.ourTeam": "Наша команда",
  "about.quality": "Качество",
  "about.qualityText": "Японские стандарты качества",
  "about.storyParagraph2": "Все товары проходят строгий контроль качества.",
  "about.storyParagraph3": "Доставляем оригинальную продукцию по всей Армении.",
  "about.support247": "Поддержка 24/7",
  "about.support247Desc": "Всегда готовы помочь",
  "about.teamMembers.anna.description": "Эксперт по японской косметике",
  "about.teamMembers.anna.name": "Анна Петросян",
  "about.teamMembers.anna.position": "Менеджер по продажам",
  "about.teamMembers.elena.description": "Специалист по БАДам и здоровью",
  "about.teamMembers.elena.name": "Елена Саркисян",
  "about.teamMembers.elena.position": "Консультант",
  "about.teamMembers.mikhail.description": "Отвечает за логистику и доставку",
  "about.teamMembers.mikhail.name": "Михаил Арутюнян",
  "about.teamMembers.mikhail.position": "Менеджер по логистике",
  "about.values": "Наши ценности",
  "about.whyChooseUs": "Почему выбирают нас",
  
  // Contacts - additional
  "contacts.deliveryQuestion": "Вопрос о доставке",
  "contacts.faq.canReturn.answer": "Да, в течение 14 дней",
  "contacts.faq.canReturn.question": "Можно ли вернуть товар?",
  "contacts.faq.deliveryTime.answer": "2-3 рабочих дня по Еревану",
  "contacts.faq.deliveryTime.question": "Сколько времени занимает доставка?",
  "contacts.faq.originalProducts.answer": "Все товары оригинальные с сертификатами",
  "contacts.faq.originalProducts.question": "Товары оригинальные?",
  "contacts.faqTitle": "Часто задаваемые вопросы",
  "contacts.howToFindUs": "Как нас найти",
  "contacts.mapPlaceholder": "Карта местоположения",
  "contacts.messageSent": "Сообщение отправлено",
  "contacts.orderQuestion": "Вопрос о заказе",
  "contacts.otherQuestion": "Другой вопрос",
  "contacts.productQuestion": "Вопрос о товаре",
  "contacts.returnQuestion": "Вопрос о возврате",
  "contacts.yourNamePlaceholder": "Ваше имя",
  
  // Profile - additional
  "profile.address": "Адрес",
  "profile.avatar": "Аватар",
  "profile.avatarUpdated": "Аватар обновлен",
  "profile.avatarUploadError": "Ошибка загрузки аватара",
  "profile.bonuses": "Бонусы",
  "profile.cancel": "Отмена",
  "profile.cancelled": "Отменен",
  "profile.confirmPassword": "Подтвердите пароль",
  "profile.credentialsUpdated": "Данные обновлены",
  "profile.currentPassword": "Текущий пароль",
  "profile.dataUpdated": "Данные сохранены",
  "profile.date": "Дата",
  "profile.delivered": "Доставлен",
  "profile.fileSizeError": "Файл слишком большой",
  "profile.item": "товар",
  "profile.items": "товара",
  "profile.loading": "Загрузка...",
  "profile.myOrders": "Мои заказы",
  "profile.newEmail": "Новый email",
  "profile.newPassword": "Новый пароль",
  "profile.noOrders": "У вас пока нет заказов",
  "profile.order": "Заказ",
  "profile.selectImage": "Выберите изображение",
  "profile.shipped": "Отправлен",
  "profile.status": "Статус",
  "profile.total": "Сумма",
  "profile.updateCredentials": "Обновить данные",
  "profile.updateError": "Ошибка обновления",
  "profile.updating": "Обновление...",
  "profile.uploading": "Загрузка...",
  
  // Default keys
  "defaultDescription": "Оригинальные японские товары высокого качества",
  "defaultKeywords": "японские товары, косметика, БАДы, продукты",
  "key": "ключ"
};

function fixRussianTranslations() {
  const filePath = './public/locales/ru/common.json';
  let data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let replaced = 0;
  
  // Replace placeholders recursively
  function replaceInObject(obj, path = '') {
    for (const [key, value] of Object.entries(obj)) {
      const currentPath = path ? `${path}.${key}` : key;
      
      if (typeof value === 'object' && value !== null) {
        replaceInObject(value, currentPath);
      } else if (typeof value === 'string' && value.includes('<РУС:')) {
        // Extract the key from placeholder
        const match = value.match(/<РУС: ([^>]+)>/);
        if (match) {
          const translationKey = match[1];
          if (russianTranslations[translationKey]) {
            obj[key] = russianTranslations[translationKey];
            replaced++;
            console.log(`RU: ${translationKey} -> ${russianTranslations[translationKey]}`);
          }
        }
      }
    }
  }
  
  replaceInObject(data);
  
  // Write back
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
  console.log(`\nRU: ${replaced} placeholders replaced\n`);
}

fixRussianTranslations();

















