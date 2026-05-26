# SMTP Configuration - Next Steps

##  What's Been Done
1 Created `.env.local` with templates for all major email providers. 
2 Created `SMTP_SETUP.md` with detailed configuration guide. 
3 Verified email infrastructure is ready (nodemailer installed). 
4 Backend API route is configured to send emails. 

## 
### Step 1: Create Email Account for Your Project
Choose one of these options:

**Option A: Gmail** (Easiest for testing)
- Create Google account for your project
- Enable 2FA
- Create App Password
- Takes ~5 minutes

**Option B: Yandex.Mail** (Popular in Russia)
- Create account at yandex.ru
- Configure security settings
- Get SMTP credentials
- Takes ~5 minutes

**Option C: Professional Service** (For production)
- Brevo, SendGrid, or AWS SES
- More reliable deliverability
- Better support
- Setup takes ~15 minutes

### Step 2: Add Credentials to `.env.local`

Edit `.env.local` in the project root and uncomment ONE provider section.

Example for Gmail:
```env
SMTP_SERVICE=gmail
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-project-email@gmail.com
SMTP_PASS=16-character-app-password
SMTP_FROM="Nippon <your-project-email@gmail.com>"
```

### Step 3: Test Configuration

```bash
npm run dev
```

Visit the email confirmation page and request a code.
- If configured correctly: Email arrives in inbox
- If not configured: Code appears in terminal

## 
See **SMTP_SETUP.md** for:
- Step-by-step setup for each provider
- Troubleshooting
- Production deployment recommendations
- Security best practices

## 
- **Gmail**: https://myaccount.google.com/security
- **Yandex**: https://mail.yandex.ru/settings
- **Mail.ru**: https://mail.ru/settings
- **Brevo**: https://www.brevo.com
- **SendGrid**: https://sendgrid.com

## File Structure

```
.env. Your credentials go herelocal                    
SMTP_SETUP. Detailed setup guidemd                 
lib/mail. Email sending logic (already working)ts                   
pages/api/auth/send-verification-code. API endpoint (already working)ts 
```

 Important Notes## 

- **Never commit `.env.local`** to git (already in .gitignore)
- Use **App Passwords** when available (Gmail, Yandex)
- **Don't use your personal account password**
- Test in **development** before production deployment

---

Once you've added credentials to `.env.local`, emails will automatically be sent to all users requesting confirmation codes. No other code changes needed!
