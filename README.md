# Padam Chhalotre — Portfolio Website

A modern, responsive personal portfolio website for **Padam Chhalotre**, a WordPress & Shopify Developer with 7+ years of experience in custom WordPress themes (ACF & CPT), WooCommerce, Shopify, Elementor, Divi, Gutenberg, Avada, and performance/SEO optimization.

Built with zero-dependency semantic **HTML5**, modern **CSS3** (custom properties, glassmorphism, Bento grid, `@media print`), and vanilla **JavaScript**.

---

## Features

- **4 Live Color Palettes + Dark/Light Mode**:
  - Default **Aurora** (Deep Obsidian + Electric Violet & Aqua Cyan gradient)
  - **Cobalt** (Midnight Sapphire + Sky Blue & Indigo)
  - **Emerald** (Obsidian + Emerald Jade & Teal)
  - **Coral** (Carbon Slate + Sunset Coral & Tangerine)
  - Persisted automatically in `localStorage` (`pc-portfolio-theme` and `pc-portfolio-palette-v2`).
- **Typography Pairing**:
  - `Bricolage Grotesque` for display headings and metrics
  - `Cormorant Garamond` for editorial italic accents
  - `Manrope` for UI and body copy
  - `JetBrains Mono` for code snippets, kickers, and technical tags
- **Interactive Portfolio Showcase (16 Live Websites)**:
  - Filterable across **All (16)**, **Custom Theme / ACF (3)**, and **Client Sites (13)**
  - Dedicated browser-frame previews for featured zero-page-builder builds (`tobylex.net`, `begen.hr`, `perfecta-travel.com`)
- **Printable Resume / Biodata Modal**:
  - Built-in CV preview modal with clean `@media print` styling to print or save directly as a PDF
- **Contact & Quick Actions**:
  - One-click copy-to-clipboard buttons for email and phone numbers with toast notifications
  - Client-side validated project inquiry form that composes a pre-filled `mailto:` email
- **Accessible & Responsive**:
  - Skip-to-content link, ARIA attributes, keyboard `Escape` modal handling, `prefers-reduced-motion` support, and mobile navigation drawer

---

## Project Structure

```text
portfolio/
├── index.html            # Main portfolio page and printable resume modal
├── assets/
│   ├── css/
│   │   └── style.css     # Theme tokens, palettes, layout, responsive & print styles
│   └── js/
│       └── main.js       # Theme/palette persistence, filters, spotlight, modal & form
└── README.md             # Project documentation
```

---

## Running Locally

Because this is a pure static HTML/CSS/JS project, no build step or Node.js setup is required.

### Option 1: XAMPP (Apache)
1. Place the `portfolio` folder inside `htdocs/projects/portfolio`.
2. Start **Apache** in the XAMPP Control Panel.
3. Open `http://localhost/projects/portfolio/` in your browser.

### Option 2: PHP or Python Built-in Server
Run either command inside the project root:

```bash
# Using PHP
php -S 127.0.0.1:8765

# Or using Python
python -m http.server 8765
```

Then open `http://127.0.0.1:8765/` in your browser.

---

## Customization

- **Personal Details, Experience & Links**: Edit the sections inside `index.html`.
- **Colors & Palettes**: Adjust CSS custom properties under `:root`, `[data-palette="..."]`, and `[data-theme="light"]` in `assets/css/style.css`.
- **Fonts**: Update the Google Fonts `<link>` in `index.html` and `--font-display`, `--font-sans`, `--font-serif`, and `--font-mono` in `assets/css/style.css`.

---

## Contact

- **Name**: Padam Chhalotre
- **Role**: WordPress & Shopify Developer
- **Email**: padamchhalotre@gmail.com
- **Phone**: +91 78285 17612 / +91 87708 71640
- **Location**: 63 Singapore Green View Premium NX2, Indore, MP, India
