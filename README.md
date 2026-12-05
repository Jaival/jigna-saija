# Jigna Saija — portfolio

Portfolio site for Jigna Saija, architect and interior designer in Ahmedabad.
Live at <https://jignasaija.vercel.app>.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4, configured in `app/globals.css` (no JS config)
- Fonts via `next/font`: Archivo (headings, logo) and Inter (body)
- `next-themes` for light/dark (follows the system setting by default)
- Contact form: react-hook-form + zod on the client, a server action that
  sends mail with nodemailer (`lib/transporter.ts`)

## Where things live

| What | Where |
| --- | --- |
| Projects (title, year, type, photos) | `data/projects.ts` — first image is the cover |
| Email and social links | `data/data.ts` |
| Colours, spacing, type | `app/globals.css` (`--bg`, `--ink`, `--muted`, `--line`, `--ph`, `--accent`) |
| Home page sections | `components/home/` |
| Photos | `public/images/{architecture,interior}_projects/<project>/` |

To add a project: put the photos in a new folder under `public/images/…`
and add an entry to `data/projects.ts`. The list sorts itself by year.

To add the client quote on the home page: fill `clientQuote` in
`components/home/About.tsx`.

## Develop

```bash
bun install
bun run dev
```

Environment variables for the contact form are in `.env.example`.

## Checks

```bash
bun run lint
bun run format:check
bun run build   # also the type check
```
