// next-i18next.config.js
module.exports = {
  i18n: {
    defaultLocale: 'ru',            // можешь сделать 'ru' по умолчанию
    locales: ['ru', 'en', 'hy'],    // русский, английский, армянский
  },
  reloadOnPrerender: process.env.NODE_ENV === 'development',
};