const { i18n } = require("./next-i18next.config");

module.exports = { 
  i18n, 
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['images.unsplash.com', 'via.placeholder.com'],
  },
};

