# AuthorsARC website (Next.js + Tailwind)

The AuthorsARC marketing site, sign-up flow, author dashboard and owner panel. Next.js 16 (App Router), React 19, Tailwind 3.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (.next/, standalone server in .next/standalone)
npm run start    # serve the production build
```

Set the API address in `.env.local` (local) or `.env.production` (server):

```
NEXT_PUBLIC_API_URL=https://your-api-host
```

It is built into the pages at build time, so rebuild after changing it.

## Structure

```
app/                    routes only; (marketing), (auth) and (onboarding) group files without changing addresses
  dashboard/            the author dashboard
  admin/dashboard/      the admin area (overview, authors, pages and content, media, trash, activity, team, account)
  preview/              opens and leaves the preview of unpublished content; refreshes the site after publishing
src/
  content/              what can be edited in the admin area: fields and built-in texts per page, and how pages read them
  features/             one folder per area: marketing, auth, onboarding, dashboard, admin
    <area>/api.js       its backend calls
    <area>/pages, components, lib
  components/
    dashboard/          shell and form kit shared by the author dashboard and the admin area
    layout/, brand/     site header, footer, buttons
    ui/                 basic form controls
  lib/                  http.js (backend calls), session.js (stored login), router.jsx, utils.js
  data/, styles/        site content, global CSS
public/                 images, video, fonts (served from /)
next.config.mjs         redirects from old addresses and cache headers
```

## Editable content

The texts, pictures, menu, footer and SEO of the public pages are edited under `/admin/dashboard/content/*`.
The definitions listed in `src/content/pages.js` describe the fields and hold the built-in texts. The backend stores only what differs
from them, so changing a built-in text here still reaches the site wherever nobody edited it. Without a backend the site
shows the last known content or the built-in texts. To make another text editable, add a field there and use it in the
section, which gets its texts as `c`.

Pages with `layout: true` are made of sections whose order is editable (`src/content/page.js`): own sections of the page, copies of
them, and ready-made ones. A ready-made section has its fields in `src/content/blocks.js` and its look in
`src/features/marketing/components/Blocks.jsx`, under the same name. Pages the team makes itself (`page-1a2b3c4d`, `src/content/ownPage.js`)
are shown by `app/(marketing)/[slug]`; when you add a route at the top level, add its address to the reserved ones in the backend
(`modules/content/pages.service.ts`).

## Notes

- **ITC Clearface Std** is a licensed font. Add `ClearfaceStd-Regular.woff2` and `ClearfaceStd-Bold.woff2`
  to `public/fonts/`; until then Fraunces is used as the fallback.
- Node 20.9 or newer is required.
