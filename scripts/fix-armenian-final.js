const fs = require('fs');

// Missing Armenian translations for About and Contacts
const armenianTranslations = {
  // About page - team and additional content
  "about.aboutPageMetaDescription": "Ճապոնական խանութի մասին - որակյալ ապրանքներ Ճապոնիայից",
  "about.aboutPageMetaTitle": "Մեր մասին - Ճապոնական խանութ",
  "about.customerCare": "Հաճախորդների խնամք",
  "about.customerCareText": "Անհատական մոտեցում յուրաքանչյուր գնորդի նկատմամբ",
  "about.fastDelivery": "Արագ առաքում",
  "about.fastDeliveryDesc": "Առաքում Երևանում և մարզերում",
  "about.highRating": "Բարձր վարկանիշ",
  "about.highRatingDesc": "Հազարավոր հաճախորդների վստահություն",
  "about.innovation": "Նորարարություն",
  "about.innovationText": "Ճապոնական նորագույն տեխնոլոգիաներ",
  "about.japaneseCulture": "Ճապոնական մշակույթ",
  "about.japaneseCultureText": "Որակի և կատարելության ավանդույթներ",
  "about.missionDescription": "Ճապոնիայի լավագույն ապրանքները բերել Հայաստան",
  "about.originalProducts": "Բնօրինակ ապրանքներ",
  "about.originalProductsDesc": "Միայն սերտիֆիկացված ապրանքներ",
  "about.ourMission": "Մեր առաքելությունը",
  "about.ourTeam": "Մեր թիմը",
  "about.quality": "Որակ",
  "about.qualityText": "Ճապոնական որակի ստանդարտներ",
  "about.storyParagraph2": "Բոլոր ապրանքները անցնում են խիստ որակի վերահսկություն:",
  "about.storyParagraph3": "Առաքում ենք բնօրինակ ապրանքներ ամբողջ Հայաստանում:",
  "about.support247": "24/7 աջակցություն",
  "about.support247Desc": "Միշտ պատրաստ ենք օգնել",
  "about.teamMembers.anna.description": "Ճապոնական կոսմետիկայի մասնագետ",
  "about.teamMembers.anna.name": "Աննա Պետրոսյան",
  "about.teamMembers.anna.position": "Վաճառքի մենեջեր",
  "about.teamMembers.elena.description": "Հավելումների և առողջության մասնագետ",
  "about.teamMembers.elena.name": "Ելենա Սարգսյան",
  "about.teamMembers.elena.position": "Խորհրդատու",
  "about.teamMembers.mikhail.description": "Պատասխանատու լոգիստիկայի և առաքման համար",
  "about.teamMembers.mikhail.name": "Միխայիլ Հարությունյան",
  "about.teamMembers.mikhail.position": "Լոգիստիկայի մենեջեր",
  "about.values": "Մեր արժեքները",
  "about.whyChooseUs": "Ինչու ընտրել մեզ",
  
  // Contacts page - forms and FAQ
  "contacts.deliveryQuestion": "Առաքման հարց",
  "contacts.faq.canReturn.answer": "Այո, 14 օրվա ընթացքում",
  "contacts.faq.canReturn.question": "Կարո՞ղ եմ վերադարձնել ապրանքը:",
  "contacts.faq.deliveryTime.answer": "2-3 աշխատանքային օր Երևանում",
  "contacts.faq.deliveryTime.question": "Որքա՞ն ժամանակ է տևում առաքումը:",
  "contacts.faq.originalProducts.answer": "Բոլոր ապրանքները բնօրինակ են՝ սերտիֆիկատներով",
  "contacts.faq.originalProducts.question": "Ապրանքները բնօրինա՞կ են:",
  "contacts.faqTitle": "Հաճախակի տրվող հարցեր",
  "contacts.howToFindUs": "Ինչպես գտնել մեզ",
  "contacts.mapPlaceholder": "Գտնվելու վայրի քարտեզ",
  "contacts.messageSent": "Հաղորդագրությունը ուղարկված է",
  "contacts.orderQuestion": "Պատվերի հարց",
  "contacts.otherQuestion": "Այլ հարց",
  "contacts.productQuestion": "Ապրանքի հարց",
  "contacts.returnQuestion": "Վերադարձի հարց",
  "contacts.yourNamePlaceholder": "Ձեր անունը"
};

function fixArmenianTranslations() {
  const filePath = './public/locales/hy/common.json';
  let data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let replaced = 0;
  
  // Replace placeholders recursively
  function replaceInObject(obj, path = '') {
    for (const [key, value] of Object.entries(obj)) {
      const currentPath = path ? `${path}.${key}` : key;
      
      if (typeof value === 'object' && value !== null) {
        replaceInObject(value, currentPath);
      } else if (typeof value === 'string' && value.includes('<HY:')) {
        // Extract the key from placeholder
        const match = value.match(/<HY: ([^>]+)>/);
        if (match) {
          const translationKey = match[1];
          if (armenianTranslations[translationKey]) {
            obj[key] = armenianTranslations[translationKey];
            replaced++;
            console.log(`HY: ${translationKey} -> ${armenianTranslations[translationKey]}`);
          }
        }
      }
    }
  }
  
  replaceInObject(data);
  
  // Write back
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
  console.log(`\nHY: ${replaced} placeholders replaced\n`);
}

fixArmenianTranslations();

















