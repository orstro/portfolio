// Next.js rewrites next/link and its own assets for `basePath`, but it does
// not rewrite plain <img src> or hand-written <link> tags. Prefix those
// manually. Keep this in sync with `basePath` in next.config.ts.
export const basePath = "/portfolio";
