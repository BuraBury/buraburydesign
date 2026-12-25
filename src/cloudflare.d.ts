// `cf workers types` refers to these without defining them, and its full runtime types clash with the DOM's.
type Fetcher = { fetch: typeof fetch }
type RateLimit = { limit(options: { key: string }): Promise<{ success: boolean }> }

declare module 'cloudflare:workers' {
    export const env: Cloudflare.Env
}
