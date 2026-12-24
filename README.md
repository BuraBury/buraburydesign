# BuraBury design

The portfolio of Paulina Bury, brand and web design for the beauty industry, made for [bura-bury.dev](https://bura-bury.dev). In English at `/` and Polish at `/pl`.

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
| Page sections             | `src/sections`                     |
| Colours, spacing and type | `src/index.css`                    |
| Gradients                 | `src/data/glows.ts`                |

`src/routeTree.gen.ts` is generated, so don't edit it.

## Contact form

The form sends its messages from your Gmail address to the same address, with the visitor's address as the reply address. It needs two values:

- `GMAIL_ADDRESS`: the Gmail address. The "mail" link in the footer also writes to it.
- `GMAIL_APP_PASSWORD`: an [app password](https://myaccount.google.com/apppasswords). It stops working when the account's Google password changes.

For development, copy `.env.example` to `.env` and fill both in. Never commit `.env`. The form then really sends emails.

For the live site, save both as secrets of the Worker:

```sh
npx wrangler secret put GMAIL_ADDRESS
npx wrangler secret put GMAIL_APP_PASSWORD
```

The build needs `GMAIL_ADDRESS` too, for the footer. If Cloudflare builds the site, add it under the Worker's build variables.

One visitor (for IPv6, one network) can send about five messages a minute; the limit is in `wrangler.jsonc`. A message that fills in the hidden field meant for bots still arrives, with `[Spam?]` in the subject. When an email can't be sent, the Worker's logs say why.

## Releases

1. Raise the version with `npm version <major|minor|patch> --no-git-tag-version` and commit it.
2. Run `npm run deploy`. It builds the site and puts it live on [bura-bury.dev](https://bura-bury.dev).
3. Publish a GitHub release from `main`, tagged `vX.Y.Z`.
