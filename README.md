# Chirag Tehria — portfolio

React, TypeScript, Vite, Tailwind CSS, Three.js / React Three Fiber / Drei, GSAP, Framer Motion, Lenis.

## Run locally
Needs Node 20.19+ or 22.12+.

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # type-check and build into dist/
    npm run preview    # serve the build

`npx vite build --mode single` makes one self-contained HTML file in `dist-single/` (uses #/ URLs).

## Environment variables (both optional)
Copy `.env.example` to `.env`.

- `VITE_FORM_ENDPOINT`: URL that accepts a JSON POST with name, email, message (for example a Formspree form). Empty: the form opens the visitor's email app.
- `VITE_SITE_URL`: your live address, used for the canonical link.

Anything starting with `VITE_` is visible to visitors. Never put a secret key in it.

## Deploy to Vercel
1. Push this folder to a new GitHub repository.
2. On vercel.com choose Add New > Project and import it. Vite is detected (build `npm run build`, output `dist`).
3. Add the environment variables if you use them, then Deploy.

Without GitHub: `npm i -g vercel`, then `vercel` (preview) and `vercel --prod`.
`vercel.json` already makes direct links such as `/projects/resq-pilot` work.

## Editing
- Project text: `src/data/projects.ts`
- Contact links, navigation, skills: `src/data/site.ts`
- 3D scene: `src/three/Scene.tsx`
- Project illustrations: `src/components/Visual.tsx`
- Styles and colour tokens: `src/styles.css`

When a private repository becomes public, delete its `repoPrivate: true` line to show the GitHub button.
