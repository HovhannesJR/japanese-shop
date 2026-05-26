import nodemailer from 'nodemailer';

interface SendVerificationEmailInput {
  to: string;
  code: string;
}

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

export function isMailConfigured(): boolean {
  return getSmtpConfig() !== null;
}

export async function sendVerificationEmail({
  to,
  code,
}: SendVerificationEmailInput): Promise<void> {
  const config = getSmtpConfig();

  if (!config) {
    throw new Error('SMTP_NOT_CONFIGURED');
  }

  const transporter = nodemailer.createTransport(
    'service' in config && config.service
      ? {
          service: config.service,
          auth: config.auth,
        }
      : {
          host: config.host,
          port: config.port,
          secure: config.secure,
          auth: config.auth,
          requireTLS: config.port === 587,
        }
  );

  try {
    await transporter.verify();
  } catch (error) {
    console.error('SMTP connection failed:', error);
    throw new Error('SMTP_CONNECTION_FAILED');
  }

  const storeName = process.env.STORE_NAME || 'Nippon';

  await transporter.sendMail({
    from: config.from,
    to,
    subject: `${storeName} — код подтверждения регистрации`,
    text: [
      `Здравствуйте!`,
      ``,
      `Ваш код подтверждения для регистрации в ${storeName}: ${code}`,
      ``,
      `Код действует 10 минут. Если вы не запрашивали регистрацию, проигнорируйте это письмо.`,
    ].join('\n'),
    html: `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
        <h2 style="color: #c41e3a;">${storeName}</h2>
        <p>Здравствуйте!</p>
        <p>Ваш код подтверждения для регистрации:</p>
        <p style="font-size: 32px; font-weight: bold; letter-spacing: 6px; color: #1a1a1a;">${code}</p>
        <p style="color: #666; font-size: 14px;">Код действует 10 минут.</p>
        <p style="color: #666; font-size: 14px;">Если вы не запрашивали регистрацию, проигнорируйте это письмо.</p>
      </div>
    `,
  });
}
