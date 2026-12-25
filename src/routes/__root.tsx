import '@fontsource/belleza/latin-400.css'
import belleza from '@fontsource/belleza/files/belleza-latin-400-normal.woff2?url'
import '@fontsource/dm-mono/400.css'
import '@fontsource/dm-mono/400-italic.css'
import '@fontsource/dm-mono/500.css'
import dmMono from '@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2?url'
import dmMonoMedium from '@fontsource/dm-mono/files/dm-mono-latin-500-normal.woff2?url'
import { createRootRoute, HeadContent, Scripts } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { languageOf } from '../data/languages.ts'
import { siteName, siteUrl } from '../data/links.ts'
import { texts } from '../data/texts.ts'
import { useLanguage } from '../hooks/useLanguage.ts'
import '../index.css'
import NotFoundPage from '../pages/NotFoundPage.tsx'

const preloadFont = (href: string) => ({
    rel: 'preload',
    as: 'font',
    type: 'font/woff2',
    href,
    crossOrigin: 'anonymous' as const,
})

const notFoundTitle = (path: string) => `${texts[languageOf(path)].notFound.title} | ${siteName}`

// Inline, because it has to run before the first frame. A browser can drop the transition, so it also checks the page before.
const skipIntro = `addEventListener('pagereveal', ({ viewTransition }) => {
    const activation = window.navigation?.activation
    const isFromSite = activation?.from && activation.navigationType !== 'reload'
    const hero = document.querySelector('.hero-frame')?.getBoundingClientRect()
    const isPastHero = hero?.bottom <= document.querySelector('header')?.offsetHeight
    if (viewTransition || isFromSite || isPastHero) document.documentElement.dataset.skipsIntro = ''
})`

const slideBetweenProjects = `addEventListener('pagereveal', ({ viewTransition }) => {
    const { from, entry } = window.navigation?.activation ?? {}
    const [before, after] = [from, entry].map(
        (page) => page?.url && new URL(page.url).pathname.split('/projects/')[1],
    )
    if (!viewTransition || !before || !after || before === after) return
    viewTransition.types?.add(entry.index < from.index ? 'previous-project' : 'next-project')
})`

// Hovering a link prepares its page, so the transition to it starts right away.
const speculationRules = {
    prerender: [
        {
            where: {
                and: [
                    { href_matches: '/*' },
                    { not: { selector_matches: '[href^="#"], [aria-current="page"]' } },
                ],
            },
            eagerness: 'moderate',
        },
    ],
}

export const Route = createRootRoute({
    head: ({ matches }) => ({
        meta: [
            { charSet: 'UTF-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
            { name: 'version', content: import.meta.env.VITE_VERSION },
            { name: 'theme-color', content: '#f4ecdd' },
            { property: 'og:type', content: 'website' },
            { property: 'og:site_name', content: siteName },
            { property: 'og:image', content: `${siteUrl}/link-preview.jpg` },
            { property: 'og:image:type', content: 'image/jpeg' },
            { property: 'og:image:width', content: '1200' },
            { property: 'og:image:height', content: '630' },
            { name: 'twitter:card', content: 'summary_large_image' },
            { title: notFoundTitle(matches.at(-1)!.pathname) },
        ],
        links: [
            ...[belleza, dmMono, dmMonoMedium].map(preloadFont),
            { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icon.png' },
            { rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: '/icon.svg' },
            { rel: 'apple-touch-icon', href: '/icon.png' },
        ],
        scripts: [
            { children: skipIntro },
            { children: slideBetweenProjects },
            { type: 'speculationrules', children: JSON.stringify(speculationRules) },
        ],
    }),
    shellComponent: Shell,
    notFoundComponent: NotFoundPage,
})

function Shell({ children }: { children: ReactNode }) {
    return (
        <html lang={useLanguage()} suppressHydrationWarning>
            <head>
                <HeadContent />
            </head>
            <body>
                {children}
                <Scripts />
            </body>
        </html>
    )
}
