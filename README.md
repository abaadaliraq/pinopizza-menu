# Pino Pizza menu

A mobile-first pizza and pasta menu with Arabic and English digital views and a bilingual print edition. The dishes, descriptions and prices are provisional. The project runs offline with no dependencies or build step.

## Open locally

Double-click `index.html` to open the menu in a current browser. JavaScript must be enabled. Use the AR and EN buttons to switch languages. Arabic is the default and the browser remembers the last selection when local storage is available.

## Print or save a PDF

1. Select **Print / Save PDF** at the bottom of the menu.
2. In the browser preview, use **A4**, **portrait** and default margins and scale so the print stylesheet controls the layout.
3. Disable browser headers and footers. If the ivory paper is absent in the preview, enable background graphics.
4. Check for three pages in order: cover, pizza, and pasta. Each section shows both languages regardless of the digital language selected.

## Update the menu

- Edit `js/menu-data.js` to change names, descriptions, image paths and prices. Enter prices as whole Iraqi dinars (for example, `16500`).
- Store replacement photos under `assets/images/pizza/` or `assets/images/pasta/`. For the alternating layout, use a near-square WebP with the complete plate visible. Transparent backgrounds work best.
- Use `css/style.css` for screen changes and `css/print.css` for A4 layout.
- The supplied logo is used unchanged in `assets/logo/pino-logo.png`.
- The 12 dish photos and cover photo are generated prototype imagery from the built-in image tool. The prompts specified complete, centered overhead plates on transparent backgrounds. The dish prompts described the menu recipes in order. The cover prompt described a complete Neapolitan Margherita on ivory stoneware.

## QR access

This project is designed for a QR arrival flow. Once an approved public URL is available, put that URL in the restaurant's QR code and test it on a guest phone. This project has no deployment and a local Windows file path is not a public URL.

