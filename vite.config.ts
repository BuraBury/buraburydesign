import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { index, rootRoute, route } from '@tanstack/virtual-file-routes'
import react from '@vitejs/plugin-react'
import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'
import pkg from './package.json' with { type: 'json' }

const routes = rootRoute('__root.tsx', [
    index('home.tsx'),
    route('/pl', 'home-pl.tsx'),
    route('/privacy', 'privacy.tsx'),
    route('/pl/privacy', 'privacy-pl.tsx'),
    route('/projects/$project', 'project.tsx'),
    route('/pl/projects/$project', 'project-pl.tsx'),
])

// The sitemap lists every crawled link, even one the prerender filter refuses.
function excludeAnchors(link: { path: string; sitemap?: { exclude?: boolean } }) {
    const isAnchor = link.path.includes('#')
    if (isAnchor) link.sitemap = { exclude: true }
    return !isAnchor
}

const hideTextUntilFontLoads = {
    name: 'font-display-block',
    enforce: 'pre' as const,
    transform: (code: string, id: string) =>
        id.includes('@fontsource')
            ? { code: code.replaceAll('font-display: swap', 'font-display: block'), map: null }
            : null,
}

function publicEmail(mode: string) {
    if (mode === 'test') return 'paulina@example.com'
    const { GMAIL_ADDRESS } = loadEnv(mode, import.meta.dirname, 'GMAIL_ADDRESS')
    if (!GMAIL_ADDRESS) throw new Error('Set GMAIL_ADDRESS, see the README')
    return GMAIL_ADDRESS
}

export default defineConfig(({ mode }) => ({
    plugins: [
        mode !== 'test' && cloudflare({ viteEnvironment: { name: 'ssr' } }),
        tanstackStart({
            router: { virtualRouteConfig: routes },
            server: { build: { inlineCss: true } },
            prerender: {
                enabled: true,
                autoSubfolderIndex: false,
                crawlLinks: true,
                filter: excludeAnchors,
            },
            sitemap: { host: 'https://bura-bury.dev' },
        }),
        react(),
        tailwindcss(),
        hideTextUntilFontLoads,
    ],
    define: {
        'import.meta.env.VITE_VERSION': JSON.stringify(pkg.version),
        'import.meta.env.VITE_EMAIL': JSON.stringify(publicEmail(mode)),
    },
    test: {
        dir: './src',
        environment: 'jsdom',
        setupFiles: './src/test/setup.ts',
        alias: { 'cloudflare:workers': '/src/test/cloudflareWorkers.ts' },
    },
}))
