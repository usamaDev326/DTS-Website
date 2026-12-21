// Company-wide details used across every page.
module.exports = {
  name: 'Dynamics Technology Systems',
  short: 'DTS',
  url: 'https://dtspk.com',
  founded: 2013,
  experienceYears: 14, // shown as "14+ years" across the site
  phone: '+92-333-3123428',
  phoneHref: 'tel:+923333123428',
  email: 'info@dtspk.com',
  address: {
    line1: 'C-222, 1st Floor, Block 6',
    line2: 'Gulshan-e-Iqbal, Karachi',
    region: 'Sindh, Pakistan',
    full: 'C-222, 1st Floor, Block 6, Gulshan-e-Iqbal, Karachi, Sindh, Pakistan',
  },
  pseb: 'Z-25-6968/22',
  profilePdf: 'docs/DTS-Profile.pdf',
  // Handled by send-mail.php on the hosting server (emails go to info@dtspk.com — set inside that file).
  formEndpoint: '/send-mail.php',
  // Google reCAPTCHA v2 checkbox SITE key (public). The SECRET key goes in mail-config.php.
  // Set both or neither; empty = no checkbox.
  recaptchaSiteKey: '6LcbGj4uAAAAABvOjTnXOgM7mKWkZ3MwpbzNO1pw',
  social: {
    facebook: 'https://www.facebook.com/DynamicsTechnologySystems',
    linkedin: 'https://www.linkedin.com/company/dynamics-technology-systems/',
  },
};
