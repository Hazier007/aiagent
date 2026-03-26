# aiagent.be

Next.js App Router project voor een Nederlandstalige, SEO-vriendelijke en conversiegerichte B2B website.

## Starten

```bash
npm install
npm run dev
```

## Lokaal bekijken op poort 3003

```bash
npm run dev -- -p 3003
```

Open daarna: `http://localhost:3003`

## Deployen op Vercel

```bash
npx vercel login
npx vercel link
npx vercel --prod
```

Optioneel: stel in Vercel een `NEXT_PUBLIC_SITE_URL` in op `https://aiagent.be` voor toekomstige canonical/SEO uitbreidingen.

## Structuur

- `app/`: pagina's en SEO metadata
- `components/`: herbruikbare UI componenten
- `content/`: gedeelde siteconfig en navigatie
- `vercel.json`: Vercel framework + security headers
