# SMTP Configuration Guide for Confirmation Codes

## Overview
The project is now ready to send email confirmation codes to users. The SMTP infrastructure is implemented and working, but needs configuration with actual email provider credentials.

## How It Works

### Current Flow
1. User requests confirmation code at `/api/auth/send-verification-code`
2. System generates 6-digit random code
3. If SMTP configured → Email sent to user
4. If SMTP NOT configured:
   - **Development**: Code printed to console
   - **Production**: Returns 503 error

### Email Structure
- **Subject**: "Nippon — код подтверждения регистрации" (in Russian)
- **Contains**: 6-digit code + valid for 10 minutes
- **Format**: HTML + Plain text

## Quick Start: Choose Your Email Provider

### 1. Gmail (Recommended for Testing)
**Pros**: Easy setup, reliable, free for testing
**Steps**:
1. Go to https://myaccount.google.com/security
2. Enable 2-Step Verification if not already enabled
3. Go to https://myaccount.google.com/apppasswords
4. Select "Mail" and "Other (custom name)" → "Japanese Shop"
5. Copy the 16-character app password
6. Edit `.env.local`:
```env
SMTP_SERVICE=gmail
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-project-email@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx
SMTP_FROM="Nippon <your-project-email@gmail.com>"
```

### 2. Yandex.Mail
**Pros**: Popular in Russia, reliable
**Steps**:
1. Go to https://mail.yandex.ru → Settings → Security
2. If 2FA enabled: Create "App password"
3. Use password or app-password
4. Edit `.env.local`:
```env
SMTP_HOST=smtp.yandex.ru
SMTP_PORT=465
SMTP_USER=your-email@yandex.ru
SMTP_PASS=your-password
SMTP_FROM="Nippon <your-email@yandex.ru>"
```

### 3. Mail.ru
**Pros**: Another popular option in Russia
**Steps**:
1. Go to https://mail.ru → Settings → Security → App passwords
2. Create new app password
3. Edit `.env.local`:
```env
SMTP_HOST=smtp.mail.ru
SMTP_PORT=465
SMTP_USER=your-email@mail.ru
SMTP_PASS=your-app-password
SMTP_FROM="Nippon <your-email@mail.ru>"
```

### 4. Brevo (Sendinblue) - For Production
**Pros**: Professional service, high deliverability
**Steps**:
1. Create account at https://brevo.com
2. Go to SMTP & API → SMTP
3. Copy SMTP credentials
4. Edit `.env.local`:
```env
SMTP_HOST=smtp-relay.brevo.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASS=your-smtp-api-key
SMTP_FROM="Nippon <your-email@example.com>"
```

### 5. SendGrid - Production Alternative
**Pros**: Excellent deliverability, developer-friendly
**Steps**:
1. Create account at https://sendgrid.com
2. Go to Settings → API Keys → Create API Key
3. Use SMTP mode
4. Edit `.env.local`:
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
SMTP_FROM="Nippon <noreply@yourdomain.com>"
```

## Configuration

### Required Environment Variables
```env
SMTP_HOST=smtp.example.com          # SMTP server hostname
SMTP_PORT=587                       # 587 for TLS, 465 for SSL, 25 for plain
SMTP_USER=your-email@example.com    # Email account for authentication
SMTP_PASS=your-password             # Password or app-password
SMTP_FROM="Store <email@example.com>" # Sender name and email
SMTP_SERVICE=gmail                  # Optional: service name (gmail, yandex, etc)
```

### Port Reference
- **25**: Plain SMTP (rarely supported, legacy)
- **587**: TLS (most common, upgrade TLS after connection)
- **465**: SSL/TLS (secure from start)

### What About SMTP_SERVICE?
- If using a well-known provider (gmail, yandex), you can set `SMTP_SERVICE` and skip `SMTP_HOST`
- Otherwise, leave blank and provide `SMTP_HOST` instead
- **Do not** provide both `SMTP_SERVICE` with unknown names and `SMTP_HOST`

## Testing Configuration

### 1. Start Development Server
```bash
npm run dev
```

### 2. Test Email Sending
- If configured: Emails sent to user's inbox
- If not configured: Code appears in console

### 3. Check Console Output
Look for one of these messages:
- ✅ Email sent successfully → Code received
- ❌ `[dev] Verification code for user@email.com: 123456` → SMTP not configured
- ❌ `SMTP_CONNECTION_FAILED` → Credentials incorrect

## Troubleshooting

### "Email not received"
1. Check spam folder
2. Verify `SMTP_FROM` matches your email account
3. Check `SMTP_USER` and `SMTP_PASS` are correct
4. Try different port: 465 (SSL) or 587 (TLS)
5. Enable "Less secure apps" if using Gmail

### "Connection failed"
1. Verify `SMTP_HOST` is correct
2. Check firewall isn't blocking SMTP port
3. Verify credentials with provider
4. Try port 25 as fallback (if available)

### "Authentication failed"
1. Double-check `SMTP_USER` and `SMTP_PASS`
2. For Gmail: Use app password, not regular password
3. For other providers: Check if app-specific password needed
4. Ensure credentials haven't expired

### "Still seeing console messages in development"
- This is normal! When SMTP not configured, codes print to console in dev mode
- Either configure SMTP or check console for the code

## File Structure
```
.env.local                              ← Create with your SMTP config
lib/mail.ts                            ← Email sending logic
lib/verificationCodes.ts               ← Code generation & storage
pages/api/auth/send-verification-code.ts  ← API endpoint
email-verifications.json               ← Code storage (auto-created)
```

## Production Deployment

### Before Going Live
1. ✅ Configure SMTP with production email account
2. ✅ Test email delivery in staging
3. ✅ Set strong `AUTH_SECRET` in production `.env`
4. ✅ Use professional email provider (Brevo, SendGrid, AWS SES)
5. ✅ Enable SPF/DKIM records for better deliverability

### Production SMTP Providers (Recommended)
- **Brevo**: Simple, reliable, good for EU
- **SendGrid**: Industry standard, excellent documentation
- **AWS SES**: Scalable, integrates with AWS infrastructure
- **Mailgun**: Developer-friendly alternative

## Security Notes
- Never commit `.env.local` to Git (already in `.gitignore`)
- Use app-specific passwords instead of account passwords when available
- Rotate credentials regularly
- Use SMTP_FROM address that matches your domain for better deliverability
- Enable SPF, DKIM, DMARC records for production domains

## Next Steps
1. Create/obtain email account for the project
2. Edit `.env.local` with SMTP credentials
3. Restart development server (`npm run dev`)
4. Test by requesting verification code
5. Check email inbox for confirmation code

---

For additional support, check your email provider's documentation:
- Gmail: https://support.google.com/mail/answer/185833
- Yandex: https://yandex.ru/support/mail/
- Mail.ru: https://help.mail.ru/
- Brevo: https://help.brevo.com/hc/en-us/articles/208963469-Setting-up-SMTP
- SendGrid: https://docs.sendgrid.com/for-developers/sending-email/integrations
