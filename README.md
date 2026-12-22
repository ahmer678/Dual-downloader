# DualDownloader starter

A polished Next.js frontend starter for a dual-platform video-tools website.

## Included
- Responsive landing page
- YouTube / TikTok / My videos tabs
- Client-side URL validation
- Clipboard paste button
- FAQ and usage-policy sections
- No scraping, DRM circumvention, or unauthorized downloading

## Run locally
1. Install Node.js 20 or later.
2. Extract this folder.
3. In the project folder run:

   ```bash
   npm install
   npm run dev
   ```

4. Open http://localhost:3000

## Important integration boundary
This starter does **not** download videos from YouTube or TikTok. YouTube's developer policies prohibit downloading, importing, backing up, caching, or storing audiovisual content through API services without prior written approval. Do not add scraping or restriction-bypass code.

For a real product, add only integrations and workflows explicitly permitted by the platform and rights holders. A practical low-cost first release is to support direct uploads of the user's own media (with size limits, MIME validation, malware scanning, temporary storage, and automatic deletion), and offer platform metadata/embeds only where allowed.

Before public launch:
- Replace the contact email in `app/page.tsx`.
- Add real Privacy Policy and Terms reviewed for your jurisdiction.
- Add rate limiting, abuse reporting, logging, and upload limits.
- Configure hosting, domain, analytics consent, and backups.
- Review platform terms and copyright obligations.

## Deployment
Push to GitHub and import the repository into a Next.js-compatible host such as Vercel. Review current free-tier limits before relying on them for production.
