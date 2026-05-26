const path = require('path');
require('dotenv').config({ path: path.join(process.cwd(), '.env.local') });

function getSmtpConfig() {
  const service = process.env.SMTP_SERVICE?.trim();
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const from = process.env.SMTP_FROM?.trim() || user;

  if (!user || !pass || !from) {
    return null;
  }

  if (service) {
    return { service, port, auth: { user, pass }, from };
  }

  if (!host) {
    return null;
  }

  return {
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    from,
  };
}

const config = getSmtpConfig();
console.log('SMTP Configuration Status:');
console.log('==========================');
if (config) {
  console.log('SMTP is CONFIGURED');
  if (config.service) {
    console.log('Service:', config.service);
  } else {
    console.log('Host:', config.host, 'Port:', config.port);
  }
  console.log('User:', config.auth.user);
  console.log('From:', config.from);
} else {
  console.log('SMTP is NOT configured');
  console.log('Please add SMTP credentials to .env.local');
}
