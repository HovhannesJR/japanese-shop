const fs = require('fs');

// Complete translation mappings
const allTranslations = {
  ru: {
    // Categories
    "categories.productsCount": "товаров",
    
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
    
    // Products - additional
    "products.addToCart": "В корзину",
    "products.addToWishlist": "В избранное",
    "products.outOfStock": "Нет в наличии",
    
    // Product - additional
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
    "product.warranty": "Гарантия"
  },
  
  en: {
    "categories.productsCount": "products",
    
    // Cart
    "cart.addressPlaceholder": "Enter address",
    "cart.backToCart": "Back to cart",
    "cart.bankTransfer": "Bank transfer",
    "cart.bankTransferDesc": "Pay via bank",
    "cart.cardPayment": "Card payment",
    "cart.cardPaymentDesc": "Visa, MasterCard",
    "cart.cashPayment": "Cash payment",
    "cart.cashPaymentDesc": "On delivery",
    "cart.checkoutDescription": "Checkout process",
    "cart.cityPlaceholder": "Enter city",
    "cart.contactInfo": "Contact information",
    "cart.dataProtection": "Data protection",
    "cart.deliveryAddress": "Delivery address",
    "cart.description": "Shopping cart",
    "cart.emptyCartDescription": "Your cart is empty",
    "cart.emptyCartTitle": "Empty cart",
    "cart.enterAddress": "Enter address",
    "cart.enterCity": "Enter city",
    "cart.enterEmail": "Enter email",
    "cart.enterName": "Enter name",
    "cart.enterPhone": "Enter phone",
    "cart.fullNamePlaceholder": "Full name",
    "cart.goToCatalog": "Go to catalog",
    "cart.invalidEmail": "Invalid email",
    "cart.orderComment": "Order comment",
    "cart.orderCommentPlaceholder": "Additional wishes",
    "cart.orderSuccess": "Order placed",
    "cart.paymentMethod": "Payment method",
    "cart.placeOrder": "Place order",
    "cart.postalCode": "Postal code",
    "cart.processingOrder": "Processing order...",
    "cart.removeItem": "Remove item",
    "cart.returnGuarantee": "Return guarantee",
    "cart.securePayments": "Secure payments",
    "cart.security": "Security",
    "cart.sslEncryption": "SSL encryption",
    "cart.yourOrder": "Your order",
    
    // About
    "about.aboutPageMetaDescription": "About Japanese shop - quality products from Japan",
    "about.aboutPageMetaTitle": "About us - Japanese Shop",
    "about.customerCare": "Customer care",
    "about.customerCareText": "Individual approach to each customer",
    "about.fastDelivery": "Fast delivery",
    "about.fastDeliveryDesc": "Delivery in Yerevan and regions",
    "about.highRating": "High rating",
    "about.highRatingDesc": "Trust of thousands of clients",
    "about.innovation": "Innovation",
    "about.innovationText": "Latest Japanese technologies",
    "about.japaneseCulture": "Japanese culture",
    "about.japaneseCultureText": "Traditions of quality and excellence",
    "about.missionDescription": "Bringing the best Japanese products to Armenia",
    "about.originalProducts": "Original products",
    "about.originalProductsDesc": "Only certified products",
    "about.ourMission": "Our mission",
    "about.ourTeam": "Our team",
    "about.quality": "Quality",
    "about.qualityText": "Japanese quality standards",
    "about.storyParagraph2": "All products undergo strict quality control.",
    "about.storyParagraph3": "We deliver original products throughout Armenia.",
    "about.support247": "24/7 Support",
    "about.support247Desc": "Always ready to help",
    "about.teamMembers.anna.description": "Expert in Japanese cosmetics",
    "about.teamMembers.anna.name": "Anna Petrosyan",
    "about.teamMembers.anna.position": "Sales Manager",
    "about.teamMembers.elena.description": "Specialist in supplements and health",
    "about.teamMembers.elena.name": "Elena Sarkisyan",
    "about.teamMembers.elena.position": "Consultant",
    "about.teamMembers.mikhail.description": "Responsible for logistics and delivery",
    "about.teamMembers.mikhail.name": "Mikhail Harutyunyan",
    "about.teamMembers.mikhail.position": "Logistics Manager",
    "about.values": "Our values",
    "about.whyChooseUs": "Why choose us"
  },
  
  hy: {
    "categories.productsCount": "ապրանք",
    
    // Cart
    "cart.addressPlaceholder": "Մուտքագրեք հասցեն",
    "cart.backToCart": "Վերադառնալ զամբյուղ",
    "cart.bankTransfer": "Բանկային փոխանցում",
    "cart.bankTransferDesc": "Վճարում բանկի միջոցով",
    "cart.cardPayment": "Քարտով վճարում",
    "cart.cardPaymentDesc": "Visa, MasterCard",
    "cart.cashPayment": "Կանխիկ վճարում",
    "cart.cashPaymentDesc": "Ստանալիս",
    "cart.checkoutDescription": "Պատվերի ձևակերպում",
    "cart.cityPlaceholder": "Մուտքագրեք քաղաքը",
    "cart.contactInfo": "Կապի տեղեկություններ",
    "cart.dataProtection": "Տվյալների պաշտպանություն",
    "cart.deliveryAddress": "Առաքման հասցե",
    "cart.description": "Գնումների զամբյուղ",
    "cart.emptyCartDescription": "Ձեր զամբյուղը դատարկ է",
    "cart.emptyCartTitle": "Դատարկ զամբյուղ",
    "cart.enterAddress": "Մուտքագրեք հասցեն",
    "cart.enterCity": "Մուտքագրեք քաղաքը",
    "cart.enterEmail": "Մուտքագրեք էլ․ փոստը",
    "cart.enterName": "Մուտքագրեք անունը",
    "cart.enterPhone": "Մուտքագրեք հեռախոսը",
    "cart.fullNamePlaceholder": "Անուն Ազգանուն",
    "cart.goToCatalog": "Անցնել կատալոգ",
    "cart.invalidEmail": "Սխալ էլ․ փոստ",
    "cart.orderComment": "Պատվերի մեկնաբանություն",
    "cart.orderCommentPlaceholder": "Լրացուցիչ ցանկություններ",
    "cart.orderSuccess": "Պատվերը ձևակերպված է",
    "cart.paymentMethod": "Վճարման եղանակ",
    "cart.placeOrder": "Ձևակերպել պատվերը",
    "cart.postalCode": "Փոստային ինդեքս",
    "cart.processingOrder": "Պատվերի մշակում...",
    "cart.removeItem": "Հեռացնել ապրանքը",
    "cart.returnGuarantee": "Վերադարձի երաշխիք",
    "cart.securePayments": "Անվտանգ վճարումներ",
    "cart.security": "Անվտանգություն",
    "cart.sslEncryption": "SSL կոդավորում",
    "cart.yourOrder": "Ձեր պատվերը"
  }
};

function replaceAllPlaceholders() {
  const locales = ['ru', 'en', 'hy'];
  
  for (const locale of locales) {
    const filePath = `./public/locales/${locale}/common.json`;
    let data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    let replaced = 0;
    
    // Replace placeholders recursively
    function replaceInObject(obj, path = '') {
      for (const [key, value] of Object.entries(obj)) {
        const currentPath = path ? `${path}.${key}` : key;
        
        if (typeof value === 'object' && value !== null) {
          replaceInObject(value, currentPath);
        } else if (typeof value === 'string' && value.includes(`<${locale.toUpperCase()}:`)) {
          // Extract the key from placeholder
          const match = value.match(new RegExp(`<${locale.toUpperCase()}: ([^>]+)>`));
          if (match) {
            const translationKey = match[1];
            if (allTranslations[locale] && allTranslations[locale][translationKey]) {
              obj[key] = allTranslations[locale][translationKey];
              replaced++;
              console.log(`${locale}: ${translationKey} -> ${allTranslations[locale][translationKey]}`);
            }
          }
        }
      }
    }
    
    replaceInObject(data);
    
    // Write back
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
    console.log(`\n${locale.toUpperCase()}: ${replaced} placeholders replaced\n`);
  }
}

replaceAllPlaceholders();

















