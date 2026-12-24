# Restaurant Website Template — HTML, CSS & JavaScript

A **free, responsive restaurant website** template in plain **HTML, CSS & JavaScript**, for a restaurant, **café**, cloud kitchen or dhaba.
It comes with a filterable **menu**, **table booking** with a WhatsApp button, opening hours that show "Open now", and no build step.

![Restaurant Website Template, home page of the demo restaurant Haldi & Hearth](screenshot.png)

A 4-page restaurant site with a menu, a booking form and a photo gallery. Change the text, add your photos and publish it the same day.

**[Live demo](https://skygitig.github.io/restaurant-website-template/)** · **[Download ZIP](https://github.com/skygitIG/restaurant-website-template/archive/refs/heads/main.zip)**

---

## Features

- **4 pages + 404**: Home, Menu, About, Book a table
- **Responsive and mobile-first**, tested from 360 px phones to 1440 px desktops, with a **sticky Call / Book bar** on phones
- **Menu with category filters** (Starters, Mains, Breads & Rice, Desserts, Drinks) and the Indian **veg / non-veg markers**, drawn in CSS with screen-reader labels
- **Print-friendly menu**: press *Print menu* and you get a clean 2-page menu (a ready PDF is included too)
- **"Open now / Closed" badge** worked out from one opening-hours object in JavaScript
- **Table booking form** that blocks past dates and only offers times when you are open, plus a **"Book on WhatsApp"** button that pre-fills the guest's details
- **Working forms through [Formspree](https://formspree.io)**, no backend needed (demo mode until you add your ID)
- **Photo gallery with a lightbox**: Esc closes it, arrow keys move between photos and focus stays inside
- **Accessible**: semantic HTML, skip link, visible focus styles, keyboard-friendly menu, WCAG AA colours, alt text on every image
- **SEO-ready**: unique titles and descriptions, Open Graph and Twitter cards, canonical links, `Restaurant` structured data (JSON-LD), SVG favicon
- **Subtle scroll animations**, switched off automatically for people who prefer reduced motion
- **Easy theming**: every colour, font, radius and spacing value is a CSS variable at the top of one file
- **No frameworks, no npm, no build step.** Open `index.html` and it works.

## More screenshots

| Home on a phone | Menu page |
|---|---|
| <img src="screenshot-mobile.png" alt="Home page on a phone, with the sticky Call and Book bar" width="300"> | <img src="screenshot-menu.png" alt="Menu page with category filters and veg / non-veg markers" width="520"> |

## Pages included

| Page | File | What's on it |
|---|---|---|
| Home | `index.html` | Hero, story teaser, 6 signature dishes, "Why people love us", hours and location strip, reviews, call to action |
| Menu | `menu.html` | 28 dishes in 5 categories with filters, veg / non-veg markers, tags, prices in ₹, tax and allergen note, Download / Print menu |
| About | `about.html` | Story, timeline, team (initials avatars), values, 6-photo gallery with lightbox |
| Book a table | `reservation.html` | Booking form, WhatsApp booking, address, phone, email, hours table (today highlighted), map link, contact form, FAQ |
| Not found | `404.html` | "This dish isn't on the menu" page with links back home |

## Quick start

1. **Get the files.** Either:
   - [Download the ZIP](https://github.com/skygitIG/restaurant-website-template/archive/refs/heads/main.zip) and unzip it, or
   - clone it:
     ```bash
     git clone https://github.com/skygitIG/restaurant-website-template.git
     ```
2. **Open `index.html`** in your browser. That's it, nothing to install.

> Tip: for live reloading while you edit, use the free **Live Server** extension in VS Code.

## Project structure

```
├── index.html          Home
├── menu.html           Menu
├── about.html          About + gallery
├── reservation.html    Book a table + contact
├── 404.html            Not found
├── favicon.svg
├── CREDITS.md          Photo credits
└── assets/
    ├── css/style.css   All styles (theme settings at the top)
    ├── js/main.js      Opening hours, menu filters, lightbox, booking, forms
    ├── menu.pdf        Printable menu (replace with your own)
    └── img/            WebP photos, map placeholder, og-image.png
```

## Customise

### 1. Restaurant name and details

The demo restaurant is **Haldi & Hearth**, a fictional place. Use your editor's *Find in files* (in VS Code: `Ctrl + Shift + F`) and replace these across all HTML files:

| Search for | Replace with |
|---|---|
| `Haldi &amp; Hearth` (in HTML) | your restaurant's name (keep `&amp;` if your name has an "&") |
| `+91 12345 67890`, `+91&nbsp;12345&nbsp;67890` and `tel:+911234567890` | your phone number |
| `hello@example.com` | your email |
| `12 Neem Tree Lane, Civil Lines` and `Jaipur, Rajasthan 302006` | your address |
| `Civil+Lines+Jaipur+Rajasthan` | your address for the Google Maps links |

The demo phone number `+91 12345 67890` is fake on purpose (Indian mobile numbers start with 6–9), so test calls from the demo never reach a real person. Remember to replace it, and also update the phone number in `assets/js/main.js` (form error message) and the JSON-LD in `index.html`.

Also set `RESTAURANT_NAME` near the top of `assets/js/main.js`. It is used in the WhatsApp message.

Then edit the text on each page: the hero, story, dishes, team and FAQ are all plain HTML.

### 2. Colours and fonts

Open `assets/css/style.css`. Everything is in **section 1, Theme settings**, at the top:

```css
:root {
  --accent: #a8431e;        /* terracotta: buttons, links, prices */
  --accent-hover: #8a3415;
  --deep: #1f4a3a;          /* leaf green: hours strip and footer */
  --saffron: #e3a72f;       /* decorative lines and shapes */
  --bg: #fbf6ee;            /* warm cream page background */
  --text: #2a1d14;
  /* ... */
}
```

Change `--accent` and every button, link and price follows. If you pick a new colour, check its contrast against white and cream with [WebAIM's contrast checker](https://webaim.org/resources/contrastchecker/) (aim for at least 4.5 : 1).

The template uses **Fraunces** for headings and **DM Sans** for body text, both from Google Fonts. To change them:

1. Pick fonts on [Google Fonts](https://fonts.google.com) and copy the `css2?family=...` URL.
2. Replace the URL in the two `fonts.googleapis.com` lines in the `<head>` of each page.
3. Update `--font-heading` and `--font-body` in `style.css`.

### 3. Menu items and prices

Each dish on `menu.html` is one `<li class="menu-item">` block:

```html
<li class="menu-item">
  <span class="diet diet--veg"><span class="sr-only">Vegetarian</span></span>
  <div>
    <h3>Paneer tikka <span class="tag tag--special">Chef’s special</span></h3>
    <p>Cottage cheese in hung curd and kashmiri chilli, charred in the tandoor.</p>
  </div>
  <p class="price">₹320</p>
</li>
```

- Copy a block to add a dish, delete one to remove it.
- **Non-veg dish:** use `diet--nonveg` and change the hidden label to `Non-vegetarian`.
- **Tags** are optional: `tag--special` (Chef's special), `tag--spicy` (Spicy) and `tag--new` (New).
- **Categories:** each `<section class="menu-category" data-category="...">` matches a filter button with the same `data-filter` value. To add a category, copy a section, give it a new `id` and `data-category`, and add a button such as `<button class="filter-btn" type="button" data-filter="thali" aria-pressed="false">Thalis</button>`.
- **Link to one category:** `menu.html#desserts` opens the menu with Desserts already selected.
- The 6 **signature dishes** on the home page are `<article class="dish-card">` blocks in `index.html`.
- **PDF menu:** replace `assets/menu.pdf` with your own file. An easy way to make one: open your edited `menu.html`, click **Print menu** and choose **Save as PDF**.
- The tax and allergen note is in the "Good to know" box at the bottom of `menu.html`.

### 4. Opening hours

All hours live in **one object** at the top of `assets/js/main.js`:

```js
var OPENING_HOURS = {
  0: [['12:00', '16:00'], ['19:00', '23:00']], // Sunday
  1: [],                                       // Monday — closed
  2: [['12:00', '15:30'], ['19:00', '23:00']], // Tuesday
  // ... up to 6 = Saturday
};
```

- Use 24-hour `"HH:MM"` times. Add as many `[opens, closes]` pairs per day as you need, or `[]` for a closed day.
- From this one object the template builds the **"Open now / Closed" badge**, the **hours list and table** (with today highlighted) and the **booking time slots**.
- The badge uses the visitor's own clock, so it assumes they are in your timezone, which is true for nearly all local guests.
- `LAST_SEATING_MINUTES`, `SLOT_MINUTES` and `BOOK_DAYS_AHEAD` (just below) control the booking times.

Also update the hours in two places that search engines read: the short text in the footer and hero of `index.html` ("Lunch & dinner, Tue – Sun"), and `openingHoursSpecification` in the JSON-LD (see step 8). The HTML hours tables are re-drawn by JavaScript, but update them too so they are right for visitors without JS.

### 5. WhatsApp number

In `assets/js/main.js`, set your number in international format, digits only (country code first, no `+` or spaces):

```js
var WHATSAPP_NUMBER = '911234567890'; // 91 = India, then your 10-digit number
```

The **Book on WhatsApp** button on `reservation.html` then opens a chat with you, pre-filled with the guest's name, date, time, number of guests and notes. While the number is still the placeholder `91XXXXXXXXXX`, the button opens WhatsApp without a number so you can test the message.

### 6. Forms (Formspree, 3 steps)

The booking form and the contact form on `reservation.html` post to [Formspree](https://formspree.io), a free service that emails you each submission, so you don't need a server.

1. **Create a free account** at [formspree.io](https://formspree.io) and click **New form**.
2. **Copy your form ID.** Your endpoint looks like `https://formspree.io/f/abcdwxyz`, and the ID is the last part.
3. **Paste it into `reservation.html`**, replacing `YOUR_FORM_ID` in both forms (use the same ID, or a separate form for each):
   ```html
   <form ... action="https://formspree.io/f/abcdwxyz" method="POST" data-ajax-form data-booking-form>
   ```

Done. Requests are sent in the background and the guest sees a friendly confirmation without leaving the page. **Until you add your ID, the forms run in demo mode**: they show the success message but nothing is sent. You can edit the confirmation text in each form's `data-success` attribute.

**Alternative: Netlify Forms.** If you host on Netlify, delete the `action` attribute, add `name="booking" data-netlify="true"` to the `<form>` (and `name="contact"` on the second one), and remove `data-ajax-form` so the page submits normally. Netlify collects submissions in your dashboard.

### 7. Photos

The demo uses free photos from Unsplash (see [`CREDITS.md`](CREDITS.md)). **Replace them with photos of your own food and space**; guests trust real photos more.

- Put your photos in `assets/img/` and update the `src`, `srcset`, `alt`, `width` and `height` of each `<img>`.
- Each photo comes in two sizes (for example `dish-samosa-800.webp` and `dish-samosa-1200.webp`). If you only have one size, delete the `srcset` and `sizes` attributes.
- Aim for **WebP**, at most about 1600 px wide and about 150 KB each. Free tools: [Squoosh](https://squoosh.app) or the export options in your photo editor.
- Write a short, useful `alt` text for every photo, for example `alt="Paneer tikka with onion rings"`.
- Ratios used: dish cards and gallery **4 : 3**, hero **5 : 4** on desktop and **3 : 2** on phones, tall story photos **4 : 5**. Other sizes work too; they are cropped to fit.
- Replace `assets/img/og-image.png` (1200 × 630 px). It is the preview shown when your site is shared on WhatsApp or social media.
- The map on `reservation.html` is an illustration (`assets/img/map-placeholder.svg`) that links to Google Maps, so no map loads until a guest asks for it. Swap it for a screenshot of your own map if you like.

### 8. JSON-LD (structured data for Google)

In the `<head>` of `index.html` there is a `<script type="application/ld+json">` block describing the restaurant. Update `name`, `url`, `telephone`, `email`, `address`, `servesCuisine`, `priceRange`, `openingHoursSpecification` and the `menu` URL. Check it afterwards with Google's [Rich Results Test](https://search.google.com/test/rich-results).

### 9. SEO and links

Each page has its own `<title>`, meta description, canonical link and Open Graph tags in the `<head>`. Change the URLs from `https://skygitig.github.io/restaurant-website-template/` to your own domain, and the Instagram link in the footer to your profile.

## Deploy

All three options below are free for small sites.

### GitHub Pages
1. Create a new repository on GitHub and push these files to the `main` branch.
2. Go to **Settings → Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
3. After a minute your site is live at `https://<username>.github.io/<repo-name>/`.

### Netlify
1. Sign in at [netlify.com](https://www.netlify.com) and choose **Add new site → Deploy manually**.
2. Drag and drop the project folder onto the page.
3. Your site is live. Connect a custom domain under **Domain settings** if you like.

### Vercel
1. Push the project to GitHub.
2. At [vercel.com](https://vercel.com), click **Add New → Project** and import the repository.
3. Leave the framework preset on **Other**, with no build command, and click **Deploy**.

> The 404 page sets its own base URL so its links and styles work at any missing address. On GitHub Pages project sites it uses `/<repo-name>/`; everywhere else it uses `/`.

## Browser support

Works in all modern browsers (Chrome, Edge, Firefox, Safari) on desktop and mobile.

## Credits

- Design and code: **[CodeWithSky](https://codewithsky.com)**
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) and [DM Sans](https://fonts.google.com/specimen/DM+Sans) via Google Fonts (SIL Open Font License)
- Logo, icons, map illustration and avatars are original artwork made for this template
- "Haldi & Hearth", its address, team and reviews are fictional placeholders

> Free to use for personal and commercial projects. Please keep the small footer credit — it helps CodeWithSky keep making free templates. 🙏

More free templates: **[codewithsky.com/website-templates](https://codewithsky.com/website-templates/)** · Instagram: [@skygitig](https://www.instagram.com/skygitig/)

### Photo credits

All food and interior photos are from [Unsplash](https://unsplash.com) under the [Unsplash License](https://unsplash.com/license). The full list of photos and photographers is in **[CREDITS.md](CREDITS.md)**.

## License

Code: [MIT](LICENSE) © 2026 CodeWithSky. Photos: Unsplash License (see [CREDITS.md](CREDITS.md)).
