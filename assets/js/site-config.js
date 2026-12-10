/**
 * DHRI Research — Central Site Configuration
 * ---------------------------------------------------------------------------
 * Update these values before going live. All pages (Header, Footer, Contact
 * Cards, Schema.org metadata, and Form Delivery) read from this single file.
 */
window.DHRI_CONFIG = {
  brand: {
    name: 'DHRI Research',
    tagline: 'Research Today. Brighter Tomorrow.',
    positioning: 'Your Global Academic Support Partner.',
    // Set logoUrl to your official logo path or URL (e.g. 'assets/images/dhri-logo.svg')
    // to automatically replace the temporary text-based logo placeholder.
    logoUrl: '',
    logoAlt: 'DHRI Research — Research Today. Brighter Tomorrow.',
    siteUrl: 'https://www.dhriresearch.com'
  },

  contact: {
    // Replace placeholders with verified official contact details before launch
    email: '[INSERT OFFICIAL EMAIL]',
    phoneDisplay: '[INSERT OFFICIAL NUMBER]',
    // Digits only with country code for tel:/WhatsApp links (e.g. '919876543210')
    phoneDigits: '',
    whatsappDigits: '',
    location: 'India',
    workingHours: '[INSERT WORKING HOURS]',
    responseTimeCopy: '[INSERT RESPONSE TIME POLICY — e.g., Enquiries are typically reviewed during working hours and answered promptly by our academic support team.]'
  },

  address: {
    // Set confirmed: true and provide registeredAddress + mapEmbedUrl ONLY after
    // the physical business address has been officially verified.
    confirmed: false,
    registeredAddress: '',
    mapEmbedUrl: ''
  },

  social: {
    // Replace with official profile URLs (https://...)
    linkedin: '',
    facebook: '',
    instagram: '',
    youtube: ''
  },

  form: {
    // Supported providers: 'custom' | 'formspree' | 'web3forms'
    // - 'custom': POSTs JSON to `endpoint` (e.g. '/api/contact' or '/backend/contact.php')
    // - 'formspree': POSTs JSON to `https://formspree.io/f/${formspreeId}`
    // - 'web3forms': POSTs JSON to 'https://api.web3forms.com/submit' using `web3formsAccessKey`
    provider: 'custom',
    endpoint: '',
    formspreeId: '',
    web3formsAccessKey: ''
  }
};
