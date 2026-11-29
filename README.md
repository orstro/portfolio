# nullsec8 portfolio

Personal portfolio for [nullsec8](https://github.com/nullsec8), built with Next.js 16, React 19 and Tailwind CSS 4. It is deployed as a static site to GitHub Pages at **https://orstro.github.io/portfolio/**.

## Local development

```bash
npm ci
npm run dev
```

Because the site uses `basePath: "/portfolio"`, open **http://localhost:3000/portfolio** (not the root URL).

## Deploying

Pushes to `main` trigger `.github/workflows/deploy.yml`, which runs `npm run build` and publishes the generated `out/` directory via the official GitHub Pages actions.

In the repository settings, **Settings → Pages → Build and deployment → Source** must be set to **GitHub Actions** (one-time setup).

## Notes

- `next.config.ts` uses `output: "export"` because GitHub Pages serves static files only. Server-only features such as API routes, `headers()`, redirects and rewrites are not available.
- `public/.nojekyll` stops GitHub Pages from ignoring the `_next` asset directory.
- `src/lib/basePath.ts` prefixes public assets referenced from plain `<img>` and `<link>` tags; Next only rewrites its own links automatically.
- The contact section uses `mailto:` links instead of a server-side form.
