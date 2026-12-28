# Ranjith Krishnamoorthi — The Engineering Experience

An interactive 3D software engineering portfolio built with Next.js, React, TypeScript, Three.js / React Three Fiber, Framer Motion, and Tailwind CSS.

## Local Development

```bash
npm install
npm run generate:resume
npm run dev
```

Open `http://localhost:3000` in your browser.

## Updating Personal Data (Single Source of Truth)

All content is cleanly separated from UI components inside `src/data/`:

- `src/data/profile.ts` — identity, bio, location, social links, resume path, engineering principles, navigation.
- `src/data/skills.ts` — technical domains, interactive topology nodes, connections, and stage labels.
- `src/data/projects.ts` — **MeshFlow** and **CropFlow** case studies, implemented vs. planned features, direct repository & demo URLs.
- `src/data/dsa.ts` — LeetCode profile URL, verified solved count, and algorithmic pattern roadmap.
- `src/data/achievements.ts` — roller-skating milestones (add photos under `public/media/`), certification gallery (set `verified: true` only after adding proof), and education timeline.

## Resume & Media

- Replace `public/resume/Ranjith-Krishnamoorthi-Resume.pdf` with your latest PDF anytime, or re-run `npm run generate:resume` after updating `scripts/generate-resume.mjs`.
- Drop achievement photos/certificates into `public/media/` and set `imagePath: "/media/<filename>"` inside `src/data/achievements.ts`.

## Production Verification & Deployment (GitHub + Vercel)

1. Verify locally:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```
2. Push this repository to GitHub (`https://github.com/Ranjith9384`).
3. Import the repository into [Vercel](https://vercel.com/new) (Next.js preset detected automatically).
4. Optional environment variable: set `NEXT_PUBLIC_SITE_URL` to your deployed Vercel URL (or future custom domain) so Open Graph, canonical metadata, `robots.txt`, and `sitemap.xml` resolve to your live URL.
5. After deploying, verify the live URL on desktop and mobile, confirm resume download works, and check navigation links.
