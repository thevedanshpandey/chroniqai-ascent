# ChroniqAI — Website v10

The production site is a responsive static HTML, CSS and JavaScript website with interactive Gravity AI and Gravity OS demos.

- `site/`: editable website and production assets.
- `search.cjs`, `products.cjs`: product and industry SEO page generator.
- `enterprise.cjs`, `illustrations.cjs`: dashboard and visual generators (operate on dist).
- `npm run build`: generate the deployable `dist/`, with canonical URLs for https://chroniqai.com.
- `npm run preview`: locally preview the built site (Python 3).
- GitHub Actions deploys the build to existing SiteCountry cPanel hosting using the original FTPS secrets.

The previous React website remains in Git history. The WordPress resource renderer, RSS feed, earlier resource sitemap entries and old product redirects are preserved. The interactive Gravity OS demo uses sample data; no real customer data is required.
