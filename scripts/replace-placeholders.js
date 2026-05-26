const fs = require('fs');
const path = require('path');

// Replacement mappings for each locale
const translations = {
  ru: {
    // Default and meta
    "defaultDescription": "Оригинальные японские товары высокого качества",
    "defaultKeywords": "японские товары, косметика, БАДы, продукты",
    
    // Catalog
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
    
    // Profile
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
    "profile.passwordMismatch": "Пароли не совпадают",
    "profile.postcode": "Индекс",
    "profile.processing": "Обрабатывается",
    "profile.saveChanges": "Сохранить изменения",
    "profile.saving": "Сохранение...",
    "profile.securityTitle": "Безопасность",
    "profile.selectImage": "Выберите изображение",
    "profile.shipped": "Отправлен",
    "profile.status": "Статус",
    "profile.total": "Сумма",
    "profile.updateCredentials": "Обновить данные",
    "profile.updateError": "Ошибка обновления",
    "profile.updating": "Обновление...",
    "profile.uploading": "Загрузка...",
    
    // Products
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
    
    "products.addToCart": "В корзину",
    "products.addToWishlist": "В избранное", 
    "products.outOfStock": "Нет в наличии",
    
    // Cart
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
    
    // Categories
    "categories.productsCount": "товаров",
    
    // Other
    "key": "ключ"
  },
  
  en: {
    "defaultDescription": "High-quality original Japanese products",
    "defaultKeywords": "japanese products, cosmetics, supplements, food",
    
    // Catalog
    "catalog.availability": "Availability",
    "catalog.brands": "Brands",
    "catalog.byRating": "By rating", 
    "catalog.clearFilters": "Clear filters",
    "catalog.default": "Default",
    "catalog.filtersButton": "Filters",
    "catalog.inStockOnly": "In stock only",
    "catalog.nameAsc": "A-Z",
    "catalog.nameAscending": "A-Z",
    "catalog.nameDesc": "Z-A", 
    "catalog.nameDescending": "Z-A",
    "catalog.noProductsFound": "No products found",
    "catalog.priceAscending": "Price low to high",
    "catalog.priceDescending": "Price high to low",
    "catalog.priceFrom": "Price from",
    "catalog.priceHigh": "Price high to low",
    "catalog.priceLow": "Price low to high",
    "catalog.priceTo": "Price to",
    "catalog.rating": "By rating",
    "catalog.tryChangeFilters": "Try changing filters",
    
    // Profile
    "profile.address": "Address",
    "profile.avatar": "Avatar",
    "profile.avatarUpdated": "Avatar updated",
    "profile.avatarUploadError": "Avatar upload error",
    "profile.bonuses": "Bonuses",
    "profile.cancel": "Cancel",
    "profile.cancelled": "Cancelled",
    "profile.confirmPassword": "Confirm password",
    "profile.credentialsUpdated": "Credentials updated",
    "profile.currentPassword": "Current password",
    "profile.dataUpdated": "Data updated",
    "profile.date": "Date",
    "profile.delivered": "Delivered",
    "profile.fileSizeError": "File too large",
    "profile.item": "item",
    "profile.items": "items",
    "profile.loading": "Loading...",
    "profile.myOrders": "My orders",
    "profile.newEmail": "New email",
    "profile.newPassword": "New password",
    "profile.noOrders": "No orders yet",
    "profile.order": "Order",
    "profile.passwordMismatch": "Passwords don't match",
    "profile.postcode": "Postcode",
    "profile.processing": "Processing",
    "profile.saveChanges": "Save changes",
    "profile.saving": "Saving...",
    "profile.securityTitle": "Security",
    "profile.selectImage": "Select image",
    "profile.shipped": "Shipped",
    "profile.status": "Status", 
    "profile.total": "Total",
    "profile.updateCredentials": "Update credentials",
    "profile.updateError": "Update error",
    "profile.updating": "Updating...",
    "profile.uploading": "Uploading...",
    
    // Products
    "product.addToCart": "Add to cart",
    "product.backToCatalog": "Back to catalog",
    "product.delivery": "Delivery",
    "product.deliveryTime": "2-3 days",
    "product.description": "Description",
    "product.features": "Features",
    "product.inStock": "In stock",
    "product.notFound": "Product not found",
    "product.original": "Original",
    "product.outOfStock": "Out of stock",
    "product.productReviews": "Product reviews",
    "product.quantity": "Quantity",
    "product.return": "Return",
    "product.returnTime": "14 days",
    "product.reviews": "reviews",
    "product.reviewsComingSoon": "Reviews coming soon",
    "product.specifications": "Specifications",
    "product.warranty": "Warranty",
    
    "products.addToCart": "Add to cart",
    "products.addToWishlist": "Add to wishlist",
    "products.outOfStock": "Out of stock",
    
    "key": "key"
  },
  
  hy: {
    "defaultDescription": "Բարձրորակ բնօրինակ ճապոնական ապրանքներ",
    "defaultKeywords": "ճապոնական ապրանքներ, կոսմետիկա, հավելումներ, սնունդ",
    
    // Catalog  
    "catalog.availability": "Առկայություն",
    "catalog.brands": "Բրենդներ",
    "catalog.byRating": "Ըստ վարկանիշի",
    "catalog.clearFilters": "Մաքրել ֆիլտրերը",
    "catalog.default": "Լռելյայն",
    "catalog.filtersButton": "Ֆիլտրեր",
    "catalog.inStockOnly": "Միայն առկա",
    "catalog.nameAsc": "Ա-Ֆ",
    "catalog.nameAscending": "Ա-Ֆ",
    "catalog.nameDesc": "Ֆ-Ա",
    "catalog.nameDescending": "Ֆ-Ա",
    "catalog.noProductsFound": "Ապրանքներ չեն գտնվել",
    "catalog.priceAscending": "Գինը ցածրից բարձր",
    "catalog.priceDescending": "Գինը բարձրից ցածր",
    "catalog.priceFrom": "Գին սկսած",
    "catalog.priceHigh": "Գինը բարձրից ցածր",
    "catalog.priceLow": "Գինը ցածրից բարձր",
    "catalog.priceTo": "Գին մինչև",
    "catalog.rating": "Ըստ վարկանիշի",
    "catalog.tryChangeFilters": "Փորձեք փոխել ֆիլտրերը",
    
    // Profile
    "profile.address": "Հասցե",
    "profile.avatar": "Ավատար",
    "profile.avatarUpdated": "Ավատարը թարմացվել է",
    "profile.avatarUploadError": "Ավատարի բեռնման սխал",
    "profile.bonuses": "Բոնուսներ",
    "profile.cancel": "Չեղարկել",
    "profile.cancelled": "Չեղարկված",
    "profile.confirmPassword": "Հաստատել գաղտնաբառը",
    "profile.credentialsUpdated": "Տվյալները թարմացվել են",
    "profile.currentPassword": "Ընթացիկ գաղտնաբառ",
    "profile.dataUpdated": "Տվյալները պահպանվել են",
    "profile.date": "Ամսաթիվ",
    "profile.delivered": "Առաքված",
    "profile.fileSizeError": "Ֆայլը չափազանց մեծ է",
    "profile.item": "ապրանք",
    "profile.items": "ապրանք",
    "profile.loading": "Բեռնում...",
    "profile.myOrders": "Իմ պատվերները",
    "profile.newEmail": "Նոր էլ. փոստ",
    "profile.newPassword": "Նոր գաղտնաբառ",
    "profile.noOrders": "Դեռ պատվերներ չունեք",
    "profile.order": "Պատվեր",
    "profile.passwordMismatch": "Գաղտնաբառերը չեն համընկնում",
    "profile.postcode": "Փոստային ինդեքս",
    "profile.processing": "Մշակում",
    "profile.saveChanges": "Պահպանել փոփոխությունները",
    "profile.saving": "Պահպանում...",
    "profile.securityTitle": "Անվտանգություն",
    "profile.selectImage": "Ընտրել պատկեր",
    "profile.shipped": "Ուղարկված",
    "profile.status": "Կարգավիճակ",
    "profile.total": "Ընդամենը",
    "profile.updateCredentials": "Թարմացնել տվյալները",
    "profile.updateError": "Թարմացման սխալ",
    "profile.updating": "Թարմացում...",
    "profile.uploading": "Բեռնում...",
    
    "key": "բանալի"
  }
};

// Function to replace placeholders with real translations
function replacePlaceholders() {
  const locales = ['ru', 'en', 'hy'];
  
  for (const locale of locales) {
    const filePath = `./public/locales/${locale}/common.json`;
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    let replaced = 0;
    
    // Function to recursively replace placeholders
    function replaceInObject(obj, path = '') {
      for (const [key, value] of Object.entries(obj)) {
        const currentPath = path ? `${path}.${key}` : key;
        
        if (typeof value === 'object' && value !== null) {
          replaceInObject(value, currentPath);
        } else if (typeof value === 'string' && value.startsWith(`<${locale.toUpperCase()}:`)) {
          // Found a placeholder, replace it
          const translationKey = currentPath;
          if (translations[locale] && translations[locale][translationKey]) {
            obj[key] = translations[locale][translationKey];
            replaced++;
            console.log(`${locale}: ${translationKey} -> ${translations[locale][translationKey]}`);
          }
        }
      }
    }
    
    replaceInObject(data);
    
    // Write back the file
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
    console.log(`\n${locale.toUpperCase()}: ${replaced} placeholders replaced\n`);
  }
}

replacePlaceholders();

















