# US Leadership Executive Group

Public website for [US LEG](https://www.usleg.org) — React, Vite, TypeScript, Tailwind CSS, and React Router. Content lives in JSON so updates stay simple.

## Development

```sh
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # typecheck + production build to dist/
npm run preview
```

## Structure

- `src/content/*.json` — editable copy, navigation, chapters, and conference overview
- `src/data/site.ts` — typed access to the JSON
- `src/pages/` — Home, About Us, Chapters, Conference
- `public/logo.png` — original US LEG logo with excess transparent padding trimmed
- `public/images/usleg-logo-original.png` — untouched source artwork

## Contact form

Set `VITE_FORMSPREE_ID` to send inquiries through Formspree. When it is unset, the form opens a pre-filled `mailto:rod@usleg.org` message and shows a confirmation.

## Optional content slots

`src/content/optional.json` is reserved for later additions such as member testimonials or sponsor logos. Leave those arrays empty until the names, quotes, and artwork are verified.

## Static hosting

The production build prerenders `/`, `/about-us`, `/chapters`, and `/conference` to HTML files so those URLs return HTTP 200 on GitHub Pages. Each inner route is written as both `route.html` and `route/index.html`. `404.html` remains the fallback for unknown paths. Set `BASE_PATH` when the site is served from a project subdirectory.
