# Abdul Raziq Sabawoon — Portfolio (React + Tailwind + React Router)

```
npm install
npm run dev       # local dev server
npm run build     # production build in dist/
npm run preview
```
Stack: Vite, React 18, React Router 6 (pages: /, /about, /services, /experience, /portfolio, /skills, /training, /contact), Tailwind CSS 3, Framer Motion, Lucide React.

- Content (profile, jobs, services, projects, skills): `src/data/content.js`
- Images: `src/assets/images/` (registered in `src/data/images.js`)
- Contact form: set `FORM_ENDPOINT` in `content.js` (e.g. Formspree). Empty = opens the visitor's email app.
- Case studies: add `objective`, `strategy`, `execution`, `results` to entries in `PROJECTS`.
- Hosting: `public/_redirects` makes routes work on Netlify; other hosts need an SPA fallback to index.html.
