# strongwomencommunity.org

Bilingual landing page for **Strong Women Community** — a 501(c)(3) nonprofit (EIN 99-4529092) in Bellflower, CA that empowers parents of children with autism by connecting them to necessary therapies and services.

## Tech

- Vanilla HTML (English + Spanish, language toggle)
- Tailwind CSS (CLI build)
- Hosted on GitHub Pages, custom domain `strongwomencommunity.org`

## Develop

```sh
npm install
npm run dev      # watches src/input.css → assets/style.css
```

Open `index.html` directly or serve with `npx serve .`.

## Build

```sh
npm run build    # minified CSS + icons
```

## Deploy

Push to `main`. GitHub Pages serves the repo root. The `CNAME` file binds the apex domain.

## License

Code: MIT. Content: CC BY 4.0.
