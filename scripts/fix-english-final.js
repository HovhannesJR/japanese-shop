const fs = require('fs');

// Missing English translations for Contacts and Cart
const englishTranslations = {
  // Contacts - additional missing keys
  "contacts.deliveryQuestion": "Delivery question",
  "contacts.faq.canReturn.answer": "Yes, within 14 days",
  "contacts.faq.canReturn.question": "Can I return the product?",
  "contacts.faq.deliveryTime.answer": "2-3 business days in Yerevan",
  "contacts.faq.deliveryTime.question": "How long does delivery take?",
  "contacts.faq.originalProducts.answer": "All products are original with certificates",
  "contacts.faq.originalProducts.question": "Are the products original?",
  "contacts.faqTitle": "Frequently Asked Questions",
  "contacts.howToFindUs": "How to find us",
  "contacts.mapPlaceholder": "Location map",
  "contacts.messageSent": "Message sent",
  "contacts.orderQuestion": "Order question",
  "contacts.otherQuestion": "Other question",
  "contacts.productQuestion": "Product question",
  "contacts.returnQuestion": "Return question",
  "contacts.yourNamePlaceholder": "Your name",
  
  // Cart - checkout specific keys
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
  "cart.item": "item",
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
  "cart.total": "Total",
  "cart.yourOrder": "Your order"
};

function fixEnglishTranslations() {
  const filePath = './public/locales/en/common.json';
  let data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let replaced = 0;
  
  // Replace placeholders recursively
  function replaceInObject(obj, path = '') {
    for (const [key, value] of Object.entries(obj)) {
      const currentPath = path ? `${path}.${key}` : key;
      
      if (typeof value === 'object' && value !== null) {
        replaceInObject(value, currentPath);
      } else if (typeof value === 'string' && value.includes('<EN:')) {
        // Extract the key from placeholder
        const match = value.match(/<EN: ([^>]+)>/);
        if (match) {
          const translationKey = match[1];
          if (englishTranslations[translationKey]) {
            obj[key] = englishTranslations[translationKey];
            replaced++;
            console.log(`EN: ${translationKey} -> ${englishTranslations[translationKey]}`);
          }
        }
      }
    }
  }
  
  replaceInObject(data);
  
  // Write back
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
  console.log(`\nEN: ${replaced} placeholders replaced\n`);
}

fixEnglishTranslations();

















