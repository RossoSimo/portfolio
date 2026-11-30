# Simone Rosso — Portfolio

My personal website, live at **[simonerosso.com](https://simonerosso.com)**. It's where I share who I am, where I've worked, the projects I've built, and the occasional blog post.

It's a small, fast, fully static site: every page is prerendered at build time and served as plain HTML by nginx, from a Docker container on my home server, exposed to the internet through a Cloudflare Tunnel.

> **Feel free to take inspiration!** If you like the layout, the structure, the animations or the self-hosting setup, borrow the ideas for your own portfolio. If you reuse the code itself, please respect the [license](#license) — and please don't reuse my personal content (texts, work history, logos).

## Pages

| Page | What's there |
| --- | --- |
| **Home** | Intro, a short about, what I'm currently working on, featured projects and latest posts |
| **Work** | A timeline of my work experience |
| **Projects** | Project cards, each linking to a write-up page |
| **Blog** | Posts written in MDX |

Plus light/dark theme, soft scroll animations (turned down automatically for people who prefer reduced motion), a sitemap, `robots.txt`, and per-page SEO metadata.

## Tech stack

- **[Next.js](https://nextjs.org) 16** (App Router) with **React 19** and **TypeScript**, built as a static export
- **[Tailwind CSS](https://tailwindcss.com) 4** for styling
- **[MDX](https://mdxjs.com)** for project write-ups and blog posts
- **[Framer Motion](https://motion.dev)** for animations
- **[next-themes](https://github.com/pacocoursey/next-themes)** for the light/dark toggle
- **Docker + nginx + Cloudflare Tunnel** for hosting

## Getting started

Requires Node.js 22 or newer.

```sh
npm install
npm run dev      # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build the static site into `out/` |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
├── app/                  # Routing only: pages re-export feature pages and set metadata
├── features/             # One folder per feature, owning its components, data and pages
│   ├── home/
│   ├── work/
│   ├── projects/         # data/projects.ts + content/<slug>.mdx
│   ├── blog/             # data/posts.ts + posts/<slug>.mdx
│   └── shared/           # Components used by more than one feature
├── components/
│   ├── ui/               # Generic primitives (layout, typography, header, footer...)
│   └── animations/       # Reusable animation building blocks
└── lib/                  # Helpers (SEO metadata, dates, class names)
```

The conventions the code follows are written down in [`AGENTS.md`](AGENTS.md).

### Adding a blog post

1. Write `src/features/blog/posts/<slug>.mdx`.
2. Add an entry to `src/features/blog/data/posts.ts`.

The post page, blog list and sitemap pick it up automatically.

### Adding a project

1. Add an entry to `src/features/projects/data/projects.ts`.
2. Write the body in `src/features/projects/content/<slug>.mdx`.
3. Add a feature page in `src/features/projects/pages/<slug>.tsx` and its route in `src/app/(pages)/projects/(items)/<slug>/page.tsx` (copy an existing project).

## Deployment

The site runs on a Debian home server with Docker Compose:

- a multi-stage `Dockerfile` builds the static export with Node, then copies only the output into a small nginx image;
- `deploy/nginx.conf` serves clean URLs, caching and security headers;
- a `cloudflared` container connects to Cloudflare, which handles HTTPS — no ports open on the router.

Step-by-step setup is in [`deploy/README.md`](deploy/README.md).

## License

The code is licensed under the [GNU GPL v3](LICENSE). Personal content — texts, work history, images and logos — belongs to me and isn't covered for reuse.
