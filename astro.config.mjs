// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import tailwindcss from '@tailwindcss/vite';

// When hosted on GitHub Pages with the custom domain (public/CNAME), keep base '/'.
// If you publish to https://<user>.github.io/<repo>/ instead, set SITE and BASE env vars.
const site = process.env.SITE ?? 'https://www.madhavbuilders.com';
const base = process.env.BASE ?? '/';
const to = (p) => base.replace(/\/$/, '') + p; // redirect targets must include the base path

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    icon(),
    sitemap({
      filter: (page) => !page.includes('/404'),
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        if (item.url === site + '/' || item.url === site + base) item.priority = 1.0;
        if (item.url.includes('/projects/')) item.priority = 0.9;
        return item;
      },
    }),
  ],
  // Preserve SEO equity from the old website URLs
  redirects: {
    '/our-projects': to('/projects/'),
    '/madhav-villa': to('/projects/madhav-villa/'),
    '/about-us': to('/about/'),
    '/contactus': to('/contact/'),
    '/privacy': to('/privacy-policy/'),
    // Removed pages
    '/projects/muktidham-apartments': to('/projects/'),
    '/property-in-vadodara': to('/projects/'),
  },
  image: {
    responsiveStyles: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
