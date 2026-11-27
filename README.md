# MLC Band website

Een React-app (Vite) voor de MLC Band: Top 2000 live uit Nederweert/Weert.

## Lokaal draaien

```bash
npm install
npm run dev
```

## Deployen op Vercel

Importeer de repo in Vercel. Vite wordt automatisch herkend:
build command `npm run build`, output `dist`. Je hoeft niets extra in te stellen.

## Content aanpassen

Alle teksten, bandleden en optredens staan in [`src/data.js`](src/data.js).
Voeg een nieuw optreden toe aan `gigs`. De site deelt optredens zelf in als "komend" of "eerder".

- Foto's en de flyer staan in `public/`.
- De geanimeerde muzikanten zitten in `src/components/Musician.jsx` (SVG) en de animaties onder "MUZIKANTEN" in `src/styles.css`.
- Het geluid van de jam is live gesynthetiseerd met Web Audio in `src/audio/engine.js`. Er zijn geen audiobestanden nodig.
