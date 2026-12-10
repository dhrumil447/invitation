# Meet weds Happy — Royal Wedding Invitation

A mobile-first, animated Indian wedding invitation built with **Vite + React + Tailwind CSS + Framer Motion**. Zero backend, zero API keys, and ready to deploy for free on Vercel.

## Quick Start (Run Locally)

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To test the production bundle locally:

```bash
npm run build
npm run preview
```

## Customizing Your Invitation (`src/config.js`)

All names, dates, venue details, family names, WhatsApp RSVP number, and event schedule live in **one file**: `src/config.js`.

Edit `weddingConfig` in `src/config.js`:
- `groomName` & `brideName`: Couple names
- `weddingDate`: ISO 8601 date string (e.g. `'2027-02-09T19:00:00+05:30'`)
- `eventTime`: Display time string
- `venueName`, `venueAddress`, `mapsLink`: Venue info & Google Maps URL
- `familyNamesGroom` & `familyNamesBride`: Host parent/family names
- `whatsappNumber`: Country code + phone number with **no `+` or spaces** (e.g. `'919876543210'`)
- `events`: Array of `{ name, date, time, venue }` objects for the timeline

## Replacing Music & Social Preview Image

1. **Background Music**: Place your royalty-free instrumental MP3 file at `public/music.mp3`. (If the file is missing, the site handles it gracefully and hides the toggle.)
2. **WhatsApp / Social Preview (`og:image`)**: Replace `public/og-image.jpg` with your own `1200x630` JPEG image so link previews look great when shared on WhatsApp, Instagram, or X.

## Adding 3D Models (`.glb`)

By default, the site renders clean transparent PNG fallbacks (`public/images/ganesha.png` and `public/images/couple.png`) so everything works out-of-the-box. To enable interactive 3D models:

1. **Where to find free `.glb` models**:
   - [Sketchfab](https://sketchfab.com) (filter by *Downloadable* + *glTF*)
   - [Poly Pizza](https://poly.pizza) (free low-poly 3D assets)
   - [Smithsonian 3D / Tripo / Meshy](https://www.meshy.ai) (generate or export `.glb`)
2. **Compress under 3 MB (Draco compression)** before adding to your project:
   - **Web (no install)**: Upload to [gltf.report](https://gltf.report), enable **Draco compression** + texture resize (1024px max), and export `.glb`.
   - **CLI**:
     ```bash
     npx @gltf-transform/cli optimize input.glb output.glb --compress draco --texture-size 1024
     ```
3. **Where to place 3D `.glb` files** (every scene renders a procedural 3D fallback until you drop these in):
   - `public/models/ganesha.glb` — Golden Lord Ganesha idol
   - `public/models/groom.glb` — Indian groom in sherwani & safa
   - `public/models/bride.glb` — Indian bride in Gujarati bridal lehenga
   - `public/models/couple.glb` — Optional combined couple model
   - `public/models/horse.glb` — Rigged white wedding horse with walking clip
   - `public/models/dhol-player.glb` — Dhol player character
   - `public/models/dancers.glb` — Sangeet dancers
   - `public/models/priest.glb` — Priest for Shubh Vivah mandap
   - `public/models/mehendi-artist.glb` — Mehendi artist
   - `public/models/baraati.glb` — Dancing baraati characters
   - Recommended format: `.glb` (glTF 2.0 binary), Draco-compressed, under 3 MB each, `1024px` max PBR textures, Y-up, meters scale (~1.7m character height).

## Deploy to Vercel (Free)

### Option 1: GitHub + Vercel Dashboard (Zero Config)
1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your repository.
3. Vercel automatically detects **Vite** (`npm run build`, output `dist`). Click **Deploy**.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```
