# Selamawit Tsegaye — Portfolio

Personal portfolio site: https://portfolio-six-red-muaced9957.vercel.app

Built with React (Create React App) and Tailwind CSS, deployed on Vercel.

## Editing content

All text, links and projects live in [`src/data/profile.js`](src/data/profile.js). The
components in `src/components/` only handle layout, so most updates touch that one file.

- **Projects**: edit `projects`. Screenshots go in `public/images/projects/` as 1440×900
  WebP images.
- **CV**: replace `public/Selamawit-Tsegaye-CV.pdf`.
- **Colours**: the site is dark by default with a light/dark switch in the header. Both
  colour sets are defined at the top of `src/index.css`.
- **Link preview image**: `public/og-image.png` (1200×630), shown when the site is shared
  on LinkedIn, Telegram, WhatsApp and similar apps.

## Contact form

The form sends messages through [Web3Forms](https://web3forms.com). Create a free access key
with your email address and paste it into `web3formsKey` in `src/data/profile.js`. Until a
key is set, the form opens the visitor's email app instead.

## Running locally

```bash
npm install
npm start        # development server at http://localhost:3000
npm run build    # production build in build/
```
