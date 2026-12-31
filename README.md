# dtspk.com — Dynamics Technology Systems website

The site is plain HTML/CSS/JS. Pages are generated from shared components by a small Node script (no packages to install).

## Commands

```
npm run build    # builds the site into dist/
npm start        # builds, then previews at http://localhost:8080
```

**Deploy:** upload the *contents* of `dist/` to the web host's root folder (e.g. `public_html`).
Run `npm run build` again after every change. Don't edit files inside `dist/`, because the next build overwrites them.

## Where things live

| What | File |
|---|---|
| Phone, email, address, PSEB no., social links | `src/data/site.js` |
| Services (menu, footer, home cards, service pages) | `src/data/services.js` |
| Case studies | `src/data/case-studies.js` |
| Products (menu, footer, product pages `/products/<slug>/`, demo forms) | content: `src/data/products.js`; page template: `src/pages/product.js`; product icons: `src/partials/product-badge.js` |
| Header / menu | `src/partials/header.js` |
| Footer | `src/partials/footer.js` |
| Contact section + forms | `src/partials/contact.js` |
| Page templates | `src/pages/*.js` |
| Styles / scripts / images / PDF | `css/`, `js/`, `images/`, `docs/` |

## Adding a case study

1. Put the client logo in `images/` (optional; without a logo the card shows the client's initials).
2. In `src/data/case-studies.js`, copy an existing entry and give it a new unique `slug`. The slug becomes the URL `/case-studies/<slug>/`.
3. Set `featured: true` to show it on the Home page (the first 3 featured ones are shown).
4. Run `npm run build`. The listing page, detail page, filters, related links and `sitemap.xml` update automatically.

## Adding a product

1. In `src/data/products.js`, copy an existing product and give it a new `slug` and `name`. Its page is `/products/<slug>/`; the menu, footer and sitemap update on build. `/products/` has no page of its own; it opens the first product. Use `hidden: true` to take a product off the site and `soon: true` to list it as "Coming soon".
2. Add its name to `$MAIL_PRODUCTS` in `src/php/mail-templates.php` so demo requests get the thank-you email.
3. Keep the content to what the product does: no accuracy figures, test results or guarantees.

## Notes

- Contact forms post to `src/php/send-mail.php`, which emails each enquiry to **info@dtspk.com**. To change the recipient, edit `$TO_EMAIL` at the top of `src/php/send-mail.php`. Each email shows which page the form was sent from, and *Reply* goes straight to the visitor.
- Mail is sent through the Titan mailbox over SMTP. Put the info@dtspk.com password in `src/php/mail-config.php` (or edit that file on the server in hPanel File Manager). If the password is empty, it falls back to the server's PHP `mail()`, which Titan often marks as spam because the domain's SPF record only allows Titan.
- `src/php/send-mail.php` needs PHP hosting. It doesn't run in the local preview (`npm start`), so test the form after uploading. Failures are written to the host's PHP error log.
- Spam protection: Google reCAPTCHA v2 (checkbox). Put the site key in `src/data/site.js` (`recaptchaSiteKey`) and the secret key in `src/php/mail-config.php` (`recaptcha_secret`), then rebuild and upload both. Set both or neither: a secret without the site key blocks every form.
- Email designs live in `src/php/mail-templates.php`: the enquiry email DTS receives and the automatic thank-you email sent to the visitor. Demo requests (e.g. eQualitySphere) always get a thank-you email; set `$THANK_YOU_FOR_ALL_FORMS = true` in `src/php/send-mail.php` to send one for every form. Edit the wording and company details in `src/php/mail-templates.php`.
- `extra/` (not in git) holds files the website does not use: the old single-page site, flyers, proposals, original photos and side projects.
- The Privacy Policy and Terms of Service are general templates. Have them reviewed before relying on them.
