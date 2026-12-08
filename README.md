# A. Ravi Kumar Yadav — Portfolio

A responsive Next.js portfolio inspired by the supplied reference: deep midnight canvas, atmospheric violet/blue lighting, fine star texture, a floating pill navigation, editorial hero typography and a curved horizon.

## Stack
- Next.js App Router + React Server Components
- TypeScript
- CSS Modules are not required; global design tokens live in `src/app/globals.css`
- Lucide React icons

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Before publishing
1. Update `src/content/site.ts` with your verified email, LinkedIn URL and resume URL.
2. Add a PDF at `public/resume.pdf` if you want to use that path.
3. Review project descriptions and links so they reflect the exact work you want public.
4. Update the Open Graph URL in `src/app/layout.tsx` to your production domain.
5. Run `npm run build`.

## Structure
```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    site-header.tsx
    hero.tsx
    section-heading.tsx
    project-card.tsx
    site-footer.tsx
  content/
    site.ts
```

The homepage is server-rendered, with a small client component for the Ask Ravi chat interaction.

## Ask Ravi chat

The floating Ask Ravi panel calls the service's `POST /api/chat` endpoint. Set
`NEXT_PUBLIC_ASK_RAVI_API_URL` to the deployed service's base URL (without a
trailing slash), then allow the portfolio's production origin in the service's
CORS configuration. The chat is still displayed when the URL is unset, with a
link to the service repository.
