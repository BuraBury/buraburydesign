import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
    worker: {
        name: 'buraburydesign',
        compatibilityDate: '2026-12-08',
        compatibilityFlags: ['nodejs_compat'],
        entrypoint: 'src/worker.ts',
        workersDev: false,
        previewUrls: false,
        observability: {
            enabled: true,
        },
        assets: {
            runWorkerFirst: ['/assets/*.mp4'],
        },
        domains: ['bura-bury.dev'],
        env: {
            GMAIL_ADDRESS: bindings.secret(),
            GMAIL_APP_PASSWORD: bindings.secret(),
            CONTACT_RATE_LIMIT: bindings.rateLimit({
                namespace: '4301',
                simple: {
                    limit: 5,
                    period: 60,
                },
            }),
            ASSETS: bindings.assets(),
        },
    },
})
