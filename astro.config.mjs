import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Netlify exposes the deployed address at build time:
//   URL              -> the production address (custom domain if one is set)
//   DEPLOY_PRIME_URL -> the address of a branch / deploy-preview build
// The fallback is only used for local builds.
const site = process.env.URL || process.env.DEPLOY_PRIME_URL || 'http://localhost:4321';

// https://astro.build/config
export default defineConfig({
    site,
    integrations: [sitemap()],

    // Astro 7 の既定は 'jsx' で、改行をはさんだインライン要素の間の空白が消える。
    // 記事は素の HTML で書いているので、Astro 6 までと同じ挙動にしておく。
    compressHTML: true,
});
