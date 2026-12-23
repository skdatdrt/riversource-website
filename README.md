# Riversource Capital website (redesign preview)

Open `index.html` directly for a design preview. The contact form requires PHP hosting to send enquiries. Keep the directory structure intact. Old bookmarks such as `#v2-about` and `#v2-team-board` redirect to the corresponding page and section.

## Where to edit

| Change | Edit |
| --- | --- |
| Homepage | `index.html` |
| Individual pages | `pages/*.html` |
| Investment and advisory pages | `pages/services/` |
| Individual biographies and roles | `pages/management/` and `pages/careers/` |
| Shared navigation labels, office details, people, roles, principles, philosophy and fund information | `components/content.js` |
| Header, footer and full-screen menu | `components/header.js`, `components/footer.js` and `components/menu.js` |
| Other shared sections | The corresponding file in `components/`, such as `banner.js`, `funds.js` or `careers.js` |
| Styling | `css/` contains global, layout, header, menu, footer, home and inner-page styles |
| Page paths and old bookmarks | `js/site.js` |
| Carousel, word animation, reveals, counters and preview forms | `js/home.js` and `js/effects.js` |
| Logo, favicon and photographs | `img/` including the 960px `-sm` copies |

The HTML files are editable source. Each `<template data-component="…">` marks a shared section that JavaScript inserts when the page loads. Keep the deferred scripts in order. The header and menu use the same navigation data, and the footer uses a subset of its labels.

## Site search

Shared content is read directly from `components/content.js`. After changing searchable page-specific HTML, run `node tools/update-search.mjs` from this folder to refresh `js/search-index.js`. The checked-in cache lets search work offline. Use Node 20 or later for this maintenance command. News remains unlisted.

## Contact form on GoDaddy

`pages/contact.html` and `js/contact.js` submit enquiries to `api/contact.php` on the same site. The handler uses PHP 8 and the hosting account's `mail()` service. Include the `api/` directory when uploading to GoDaddy Web Hosting (cPanel) and serve the site over HTTPS. No mailbox password is stored in the website.

The fixed sender and recipient are `info@riversourcecap.com`. Reply goes to the visitor's validated email address. First name, email and message are required. Last name and phone are optional. The handler limits submissions to five attempts per IP address per ten minutes using the server's writable temporary directory.

Before launch, verify the hosting plan supports PHP mail and submit a test through the hosted contact page. Check the actual inbox and Reply address. A successful submission confirms the server accepted the message for sending. If mail is handled externally, check [cPanel email routing](https://www.godaddy.com/help/change-my-email-routing-for-web-hosting-cpanel-12380) and [GoDaddy's form mail guidance](https://www.godaddy.com/help/send-form-mail-using-an-smtp-relay-server-953).

Login forms remain design previews. Job applications open the visitor's email app.
