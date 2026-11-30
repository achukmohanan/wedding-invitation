# Akshay & Anakha

A static wedding invitation built with React, TypeScript, Vite, Tailwind CSS and GSAP.

Run `npm ci` and `npm run dev` to develop locally. Run `npm run build` to generate `dist`.

On Vercel, select the Vite framework preset and use `dist` as the output directory. On Netlify, use the included build settings. Set `VITE_SITE_URL` to the final HTTPS origin without a trailing slash before building so WhatsApp fetches the correct preview image.

## Wedding media

Add optimized files under `public/media/` and rebuild. The page detects these filenames:

- `hero.webp` for the opening still.
- `photo-01.webp`, `photo-02.webp`, and so on for the gallery and couple portraits.
- `film-01.mp4` for a user-controlled wedding film.
- `invitation.webp` for the original invitation card.
- `car.png` for a transparent wedding-car image with the couple seated inside.
- `music.mp3` for optional background music.
- `preview.jpg` for a 1200 × 630 WhatsApp preview image.

The temporary garden artwork is illustrative. The ceremony countdown uses 11:25 AM IST and the calendar file contains both events.
