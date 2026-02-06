# Quiet Dog Gallery

## Architecture overview
- Node.js + Express backend serves a minimal JSON API and static frontend.
- Frontend is vanilla HTML/CSS/JS for a calm, lightweight gallery.
- Local filesystem storage keeps artwork metadata and generated assets.
- AI transformation is abstracted to placeholder functions for easy vendor swap.
- Stripe Checkout is supported when `STRIPE_SECRET_KEY` is configured.

## Folder structure
```
public/
  assets/
  scripts/
  artwork.html
  confirmation.html
  index.html
  upload.html
  styles.css
data/
  artworks.json
server.js
package.json
```

## Frontend
- Landing page: `/` (gallery wall).
- Artwork page: `/artwork.html?id=...`.
- Upload flow: `/upload.html`.
- Confirmation: `/confirmation.html?artwork=...`.

## Backend
- `GET /api/artworks` list available artworks.
- `GET /api/artworks/:id` fetch a single artwork.
- `POST /api/upload` accepts image upload and style selection.
- `POST /api/checkout` starts Stripe Checkout or mock flow.
- `POST /api/confirm` confirms purchase and returns download link.

## AI image generation placeholder logic
- `applyStyle()` and `normalizeArtwork()` in `server.js` transform and standardize images.
- Replace these functions with your preferred AI pipeline while keeping the same signature.

## Payment flow
- With `STRIPE_SECRET_KEY`, `/api/checkout` creates a Stripe Checkout session.
- Without Stripe, `/confirmation.html` is used as a mock download flow.

## Deployment notes
1. Install dependencies: `npm install`.
2. Set environment variables:
   - `STRIPE_SECRET_KEY` for Stripe Checkout (optional).
3. Start server: `npm start`.
4. Access the gallery at `http://localhost:3000`.
