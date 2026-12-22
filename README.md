# <img src="public/favicon.svg" width="34" alt=""> Bento Portfolio

A minimal personal portfolio laid out as a responsive bento grid.

## Description

Profile, links, stack, location and projects sit in one grid of cards that rearranges itself from phone to desktop. The site supports several languages and a dark and a light theme.

All the content lives in plain files, so you change the portfolio without touching the code. You can also edit it visually with Nuxt Studio, locally or in production.

## Getting started

### Dependencies

- Node.js 22.5 or later (npm included)
- Nuxt 3, Nuxt Content, Nuxt Studio and Tailwind CSS, installed with npm

### Installing

```bash
git clone https://github.com/andrea-salvalaggio/bento-portfolio.git
cd bento-portfolio
npm install
```

### Executing the program

```bash
npm run dev        # site at http://localhost:3000
npm run build      # production build
npm run preview    # serve the build
```

### Editing the content

- `content/site.yml`: profile, links, stack, default language and theme, and the order of the grid blocks.
- `content/lang/<code>.json`: the texts of one language. Add a file to add a language.
- `content/projects/<name>.yml`: one file per project.
- `public/images/`: the images used by the content.

Stack icons are [Simple Icons](https://simpleicons.org) slugs. Remove the `theme` block from the grid to keep a single theme.

With `npm run dev` running, the Studio button at the bottom left of the page edits the same files visually.

### Deploying

1. Import the repository in Vercel and keep the default build command. Studio needs a server, so do not use `nuxt generate`.
2. In **Settings → Environment Variables**, enable **Automatically expose System Environment Variables**.
3. Create a GitHub OAuth app at [github.com/settings/developers](https://github.com/settings/developers), with the callback URL `https://<your-domain>/__nuxt_studio/auth/github`.
4. Add the variables listed in `.env.example`, then redeploy.

In production, open `/_studio` and log in with GitHub: each change you publish becomes a commit, and Vercel redeploys the site.

## Help

Run the type checker if something does not build:

```bash
npm run typecheck
```

An unknown stack icon prints a warning with its slug in the terminal.

## Authors

Andrea Salvalaggio — [@andrea-salvalaggio](https://github.com/andrea-salvalaggio)

## License

MIT. See [LICENSE](LICENSE).
