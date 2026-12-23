# Jozi LPG Gas — Updated Website

Responsive static HTML/CSS/JavaScript website for Jozi LPG Gas.

## Project files
- `index.html` — content, SEO/social metadata, LocalBusiness structured data and embedded map
- `styles.css` — responsive styling
- `script.js` — mobile navigation and WhatsApp enquiry form
- `favicon.svg` — temporary branded monogram favicon

## Run locally
From this folder run:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.

## Before publishing
1. Replace every `https://YOUR-DOMAIN-HERE/` value in `index.html` with the final website URL.
2. Replace the monogram in the header/footer and `favicon.svg` with the official company logo when supplied.
3. Confirm that WhatsApp number `+27 78 477 9544` is still the correct active business WhatsApp account.
4. Confirm that phone numbers `084 023 7751` and `084 969 6786` are active and approved for publication.
5. Confirm prices, stock, product details and delivery coverage.
6. Confirm the business address and Google Maps pin.
7. Replace illustrative cylinder/regulator artwork and stock hero photography with approved company photos if available.
8. Add a real social preview image at `assets/jozi-lpg-social.jpg` and update the Open Graph image URL.
9. After deployment, submit the live site to Google Search Console. Google controls indexing and search appearance; metadata does not guarantee a particular result.

## Catalogue
- 3kg gas: R450
- 5kg gas: R500
- 7kg gas: R600
- 9kg gas: Enquire
- 19kg gas: Enquire
- 48kg gas: Enquire

The original regulator options (R50, R100, R150 and R200) remain in place and should be reconfirmed before publishing.


## Official social media
- Facebook: https://www.facebook.com/lpggasjozi/
- Instagram: https://www.instagram.com/jozilpg/

Both links are included in the contact section and footer.


## Official logo integration
The website now uses the supplied Jozi LPG Gas SVG logo assets:
- `assets/jozi-lpg-primary-horizontal.svg` — header logo
- `assets/jozi-lpg-stacked.svg` — footer logo
- `assets/jozi-lpg-icon.svg` — standalone brand icon
- `assets/favicon.svg` — browser favicon
- `assets/jozi-lpg-monochrome.svg` — monochrome print option

Keep the `assets/` folder alongside `index.html`, `styles.css` and `script.js` when deploying.
