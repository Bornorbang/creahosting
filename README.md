# Crea Hosting

Foundation for the Crea Hosting website, built with Next.js App Router, React, TypeScript, Tailwind CSS and next-themes.

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Visit http://localhost:3000. Run `npm run typecheck` and `npm run build` to check the project.

The App Router lives in `src/app`. Server-side API endpoints can be added as route handlers there. The theme provider follows the system preference by default and supports light and dark modes.

The project can be imported into Vercel from its GitHub repository.

## Search visibility and enquiries

Set `NEXT_PUBLIC_SITE_URL` to the final public origin (for example, `https://www.example.com`) in Vercel before building. This enables absolute sitemap URLs and the sitemap reference in `robots.txt`. Without it, the sitemap is empty because the final domain has not been confirmed.

The enquiry form sends messages using SMTP. Set SMTP_HOST, SMTP_USER and SMTP_PASSWORD as server-side environment variables locally and in Vercel. The password must never be committed. Domain enquiries do not check live availability. Prices, specific service commitments, company details, and legal policies should be confirmed before publication.

## Image credits

The photographs in `public/photos` are illustrative stock images from Unsplash; they do not depict Crea Hosting's team, premises or infrastructure:

- `collaboration.jpg`: https://unsplash.com/photos/d307ca884978
- `workspace.jpg`: https://images.unsplash.com/photo-1498050108023-c5249f4df085
- `infrastructure.jpg`: https://unsplash.com/photos/ef010cbdcc31
- `office.jpg`: https://unsplash.com/photos/6870744d04b2
