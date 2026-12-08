# Bento Portfolio

A personal portfolio laid out as a responsive bento grid, built with Nuxt 3, Nuxt Content and Nuxt Studio. It supports several languages and a dark and a light theme.

## Getting started

Requires Node.js 22.5 or later.

```bash
npm install
npm run dev
```

## Editing the content

All texts, images and blocks live in `content/`:

- `content/site.yml`: profile, links, stack, default language and theme, and the order of the grid blocks.
- `content/lang/<code>.json`: the texts of one language. Add a file to add a language.
- `content/projects/<name>.yml`: one file per project.
- `public/images/`: the images used by the content.

Stack icons are [Simple Icons](https://simpleicons.org) slugs. Remove the `theme` block from the grid to keep a single theme.

## Nuxt Studio

You can also edit the content visually:

- **Local:** with `npm run dev` running, use the Studio button at the bottom left of the page. Changes are saved to the files.
- **Production:** open `/_studio` and log in with GitHub. Each change you publish becomes a commit, and Vercel redeploys the site.

The field labels of the editor are in Italian. Set `NUXT_PUBLIC_STUDIO_LANG_DEFAULT_LOCALE` to change the language of the rest of the interface, for example to `it`. The value is read at build time.

## Deploy on Vercel

1. Import the repository in Vercel and keep the default build command. Studio needs a server, so do not use `nuxt generate`.
2. In **Settings → Environment Variables**, enable **Automatically expose System Environment Variables**. Studio reads the repository and branch from them.
3. Create a GitHub OAuth app at [github.com/settings/developers](https://github.com/settings/developers), with the callback URL `https://<your-domain>/__nuxt_studio/auth/github`.
4. Add the variables listed in `.env.example`, then redeploy.

Outside Vercel, set the repository in the `studio` block of `nuxt.config.ts`.
