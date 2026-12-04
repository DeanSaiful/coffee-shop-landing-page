# Brew & Bloom

A landing page for Brew & Bloom, a specialty coffee café in Kuala Lumpur.

**Live site:** https://deansaiful.github.io/coffee-shop-landing-page/

## What's on the page

- **Home**: a full-width photo with the café's tagline
- **Menu**: coffee, non-coffee drinks and fresh bakes, with prices
- **Our Story** and **Our Space**: about the café and its room
- **Visit Us**: opening hours and location

## Built with

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8
- [lucide-react](https://lucide.dev/) icons

## Run locally

You need [Node.js](https://nodejs.org/) 22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173/coffee-shop-landing-page/.

On Windows PowerShell, if `npm` is blocked by the script execution policy, use `npm.cmd` in place of `npm`.

## Build

```bash
npm run build
```

The production files go to `dist/`. To preview the build locally, run `npm run preview`.

## Deploy

The site deploys automatically. Every push to `main` runs the [Deploy to GitHub Pages](.github/workflows/deploy.yml) workflow, which builds the site and publishes it to GitHub Pages. Progress shows in the repository's **Actions** tab, and the live site updates once the run finishes.

To redeploy without a code change, open **Actions → Deploy to GitHub Pages → Run workflow**.

If you rename the repository, update `base` in [vite.config.js](vite.config.js) to match the new name, or the live page will load blank.

## Photo credits

Photos from Wikimedia Commons:

- [Matcha latte](https://commons.wikimedia.org/wiki/File:Matcha_tea_latte_with_rosetta_latte_art.jpg) by Irvan Ary Maulana (CC BY-SA 4.0)
- [Espresso pour](https://commons.wikimedia.org/wiki/File:Espresso_coffee_pouring_from_retro_espresso_machine.jpg) by Shixart1985 (CC BY 2.0)
- [Almond croissant](https://commons.wikimedia.org/wiki/File:Almond_croissant_-_Workshop_Coffee_Lab_2025-06-27.jpg) by Andy Li (CC0)
