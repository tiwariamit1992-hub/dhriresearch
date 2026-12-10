# DHRI Research — Website Configuration & Form Delivery Guide

## 1. Central Brand & Placeholder Setup
Edit `assets/js/site-config.js` to replace placeholders before launch:
- `brand.logoUrl`: Path or URL to the official DHRI Research logo image (leaves the `<img>` slot independently replaceable; if empty, the text-based placeholder renders).
- `contact.email`, `contact.phoneDisplay`, `contact.phoneDigits`, `contact.whatsappDigits`, `contact.workingHours`, `contact.responseTimeCopy`.
- `address.confirmed`: Set to `true` and supply `registeredAddress` + `mapEmbedUrl` only once the physical business address is verified.
- `social`: Official LinkedIn, Facebook, Instagram, and YouTube URLs.

## 2. Connecting Live Contact Form Delivery
Choose one of the three supported modes in `assets/js/site-config.js` (`DHRI_CONFIG.form`):

### Option A: Web3Forms or Formspree (Static Hosting / Zero Backend)
- **Web3Forms**: Set `provider: 'web3forms'` and `web3formsAccessKey: 'YOUR_ACCESS_KEY'`.
- **Formspree**: Set `provider: 'formspree'` and `formspreeId: 'YOUR_FORM_ID'`.

### Option B: Vercel / Node.js Serverless (`backend/api/contact.js`)
1. Deploy with `api/contact.js` mapped to `/api/contact`.
2. Set `RESEND_API_KEY`, `DHRI_CONTACT_EMAIL`, and `DHRI_FROM_EMAIL` in environment variables.
3. Set `provider: 'custom'` and `endpoint: '/api/contact'`.

### Option C: PHP / cPanel / Shared Hosting (`backend/contact.php`)
1. Set `$recipientEmail` in `backend/contact.php`.
2. Set `provider: 'custom'` and `endpoint: 'backend/contact.php'`.
