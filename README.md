# AuthorsARC landing page (React + Vite + Tailwind)

Pixel-for-pixel port of `code.html`. Same markup, same classes, same CSS.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs /dist
npm run preview  # serve the production build
```

## Structure

```
public/
  hero.mp4              hero background video
  books/*.jpg           hero corner book covers
  fonts/                put licensed ITC Clearface Std web fonts here (see README.txt)
src/
  index.css             all custom CSS (copied verbatim) + Tailwind layers
  data.js               templates, FAQ, reviews, dashboard sample data
  App.jsx               page + global effects (scroll progress, reveal, counters, spotlight, magnetic buttons)
  components/           one file per section
    Templates.jsx       3D coverflow of the live AuthorsARC templates (iframes)
    DashboardApp.jsx    interactive author dashboard (7 tabs)
```

## Notes

- **ITC Clearface Std** is a licensed font. Add `ClearfaceStd-Regular.woff2` and `ClearfaceStd-Bold.woff2`
  to `public/fonts/`; until then Fraunces is used as the fallback.
- Template windows load the live pages from `authorsarc.com` in iframes.

## Deploy to Vercel

The project is ready for Vercel. Routing, caching and the build are configured in `vercel.json`.

**Option A: import the Git repo (recommended)**
1. Push the repo to GitHub, GitLab or Bitbucket.
2. In Vercel, click **Add New → Project** and import the repo.
3. Leave the settings as they are and click **Deploy**.
   - The root `vercel.json` builds the `authorsarc-react` folder automatically.
   - Alternatively, set **Root Directory** to `authorsarc-react`; the `vercel.json` inside that folder is then used.

**Option B: Vercel CLI**
```bash
cd authorsarc-react
npx vercel        # preview deploy
npx vercel --prod # production deploy
```

What the config does:
- **Client-side routes** (`/pricing`, `/how-it-works`, `/our-story`, `/contact`, `/get-started`) are served by `index.html`, so refreshing or sharing a deep link works.
- **Real files** (JS, CSS, images, video) are always served first; only URLs with no matching file fall back to `index.html`.
- **Hashed build assets** in `/assets` are cached for a year. Book covers, fonts and the hero video are cached for a week.
- **Node 18.18+** is required (`engines` in `package.json`, `.nvmrc` = 20).

Before going live, connect the two forms to real endpoints. Both currently simulate sending:
- `src/pages/GetStarted.jsx`: `onSubmit` (look for `TODO`)
- `src/pages/Contact.jsx`: `onSubmit` (look for `TODO`)
