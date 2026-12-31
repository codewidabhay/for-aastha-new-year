# For Aastha Joshi — New Year Keepsake

A single-page, editorial New Year website crafted with **React**, **Vite**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lenis** smooth scrolling — zero backend required.

## Quick Personalization

Everything personal lives in **one file**:

- [`src/data/letterConfig.ts`](src/data/letterConfig.ts) — edit:
  - `senderName` & `letter.signature` (set to **Abhay Pratap Singh**)
  - `letter.paragraphs`
  - Photo paths & captions under `memories.items`
  - Wishes & promises under `wishes.items`
  - Midnight finale text & replay button labels

To swap or add photos, drop your image files into `public/photos/` and update the `imageUrl` field (e.g. `"/photos/our-photo.jpg"`).

### Song ("Apocalypse")

Your audio file is wired from:

```text
public/audio/apocalypse.mp3
```

When Aastha clicks **"Open for Aastha"**, the site automatically fades in and loops `apocalypse.mp3` starting directly at **17 seconds**, and the corner sound button pauses/resumes it.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

This creates a static `dist/` folder ready to deploy anywhere.

## Zero-Config Deployment

- **Vercel**: Push this folder to GitHub → import in [vercel.com](https://vercel.com) (auto-detects Vite).
- **Netlify**: Drag and drop the `dist/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or connect your repo with build command `npm run build` and publish directory `dist`.
- **Cloudflare Pages**: Connect your repo with framework preset **Vite** (`npm run build` → `dist`).
