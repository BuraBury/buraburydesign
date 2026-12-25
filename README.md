# BuraBury design

The portfolio of Paulina Bury, brand and web design for the beauty industry, made for [bura-bury.dev](https://bura-bury.dev). In English at `/` and Polish at `/pl`, with a page for each project under `/projects`.

Built with React, TypeScript, [TanStack Start](https://tanstack.com/start) and Tailwind CSS, for Cloudflare Workers.

## Getting started

Run `nvm install` first: npm refuses to run on any Node version other than the one in `.nvmrc`.

```sh
npm install
cp .env.example .env
npm run dev
```

Fill in `.env` before you start, see [Contact form](#contact-form).

Run `npm run check` before you push: it checks the formatting, lint and types, runs the tests and builds.

## Where to change things

| What                      | Where                              |
| ------------------------- | ---------------------------------- |
| Texts and page titles     | `src/data/en.ts`, `src/data/pl.ts` |
| Links                     | `src/data/links.ts`                |
| Starting prices           | `src/data/services.ts`             |
| Projects and their images | `src/data/projects.ts`             |
| Moving card backgrounds   | `src/shaders`                      |
| Page sections             | `src/sections`                     |
| Colours, spacing and type | `src/index.css`                    |
| Styles of one section     | `src/styles`                       |
| Gradients                 | `src/data/glows.ts`                |
| Garnizen's gradients      | `src/data/garnizenGradients.ts`    |
| Code only the Worker runs | `src/server`                       |

`src/routeTree.gen.ts` and `src/worker-configuration.d.ts` are generated, so don't edit them. The second one takes its types from `cloudflare.config.ts`; `npm run types:worker` generates it again.

The security headers are set in `src/server/withSecurityHeaders.ts`. The build writes them to Cloudflare's `_headers` file for the static files too, from `vite.config.ts`.

## Contact form

The form sends its messages from your Gmail address to the same address, with the visitor's address as the reply address. It needs two values:

- `GMAIL_ADDRESS`: the Gmail address. The contact section and the privacy policy show it.
- `GMAIL_APP_PASSWORD`: an [app password](https://myaccount.google.com/apppasswords). It stops working when the account's Google password changes.

For development, copy `.env.example` to `.env` and fill both in. Never commit `.env`. The form then really sends emails.

For the live site, save both as secrets of the Worker:

```sh
npx cf workers secrets update GMAIL_ADDRESS --worker buraburydesign
npx cf workers secrets update GMAIL_APP_PASSWORD --worker buraburydesign
```

The build needs `GMAIL_ADDRESS` too, because the pages show the address. If Cloudflare builds the site, add it under the Worker's build variables.

One visitor (for IPv6, one network) can send about five messages a minute; the limit is in `cloudflare.config.ts`. A message that fills in the hidden field meant for bots still arrives, with `[Spam?]` in the subject. When an email can't be sent, the Worker's logs say why.

## Releasing

Work lands on `dev`, and `main` only changes with a release.

1. On a branch from `dev`, run `npm version <number> --no-git-tag-version` and merge it back.
2. Open a pull request from `dev` into `main` and merge it once its check has passed.
3. On an up-to-date `main`, run `npm run deploy`. It builds the site and puts it live on [bura-bury.dev](https://bura-bury.dev). The first time, sign in with `npx cf auth login`.
4. Publish a GitHub release from `main`, tagged `vX.Y.Z`.
