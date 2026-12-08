# Bento Portfolio

Personal portfolio for a Web & Frontend Developer, built as a responsive **Bento Grid** composition. The project prioritizes visual hierarchy, readability, reusable components, and a simple foundation to customize.

## Features

- Asymmetrical homepage grid optimized for desktop, tablet, and mobile.
- Content-driven: texts, images, links, stack and the order of the grid blocks live in `content/`, editable by hand or visually with Nuxt Studio.
- Multilingual: one JSON file per language, with a language switcher that reveals the new texts word by word.
- Dark and light theme, revealed with a soft circle that grows from the switch. The visitor's choice is remembered; remove the theme block to keep a single theme.
- Stack icons from [Simple Icons](https://simpleicons.org), picked by slug in `content/site.yml`.
- Centralized design system with SCSS tokens and CSS custom properties.
- Accessible, reusable Vue components for intro, projects, stack, social links, and contact.
- Copy-email action with accessible feedback and a `mailto:` fallback.
- Essential SEO, and `prefers-reduced-motion` support for every animation.

## Stack

- [Nuxt 3](https://nuxt.com/) + [Vue 3](https://vuejs.org/) + TypeScript
- [Nuxt Content](https://content.nuxt.com/) for the content, and [Nuxt Studio](https://nuxt.studio) for visual editing
- [Tailwind CSS](https://tailwindcss.com/) for local utilities and responsive styling
- SCSS (`sass`) for tokens, mixins, layout, and shared UI patterns
- [Lucide](https://lucide.dev/), Font Awesome and Simple Icons for icons
- Vercel as the deployment target

## Getting started

### Requirements

- Node.js 22.5 or later (Nuxt Content uses the built-in `node:sqlite`)
- npm 10 or later

### Installation

```bash
git clone <your-repository-url>
cd bento-portfolio
npm install
npm run dev
```

## Editing the content

Every text, image and block lives in `content/`, not in the components:

- `content/site.yml`: profile, links, stack, default language and theme, and the order of the grid blocks.
- `content/lang/<lang>.json`: all the texts of one language. Add a file to add a language.
- `content/projects/<name>.yml`: one file per project.
- `public/images/`: the images referenced by the content.

You can edit these files by hand, or visually with Nuxt Studio.

## Nuxt Studio

[Nuxt Studio](https://nuxt.studio) adds a visual editor for the content.

- **Local:** run `npm run dev` and use the Studio button at the bottom left of the page. Changes are saved straight to the files in `content/` and `public/`.
- **Production:** open `/_studio` on your site and log in with GitHub. Every change you publish becomes a commit on the repository, and Vercel redeploys the site.
- **Editor language:** set `NUXT_PUBLIC_STUDIO_LANG_DEFAULT_LOCALE` (for example `it`) to translate the Studio interface. The field labels come from `content.config.ts` and are written in Italian, since Studio has no per-language labels.

## Deploy on Vercel

1. Import the repository in Vercel. The Nuxt preset is detected; keep the default build command (`nuxt build`). Studio needs a server, so do not switch to `nuxt generate`.
2. In **Settings → Environment Variables**, enable **Automatically expose System Environment Variables**: Studio reads the repository and branch from them.
3. Create a GitHub OAuth app at [github.com/settings/developers](https://github.com/settings/developers):
   - Homepage URL: `https://<your-domain>`
   - Authorization callback URL: `https://<your-domain>/__nuxt_studio/auth/github`
4. Add its keys to the Vercel environment variables (see `.env.example`):
   - `NUXT_STUDIO_AUTH_GITHUB_CLIENT_ID`
   - `NUXT_STUDIO_AUTH_GITHUB_CLIENT_SECRET`
5. Redeploy, then open `https://<your-domain>/_studio`.

Outside Vercel, set the repository in the `studio` block of `nuxt.config.ts`.
