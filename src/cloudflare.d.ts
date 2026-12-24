declare module 'cloudflare:workers' {
    export const env: {
        GMAIL_ADDRESS?: string
        GMAIL_APP_PASSWORD?: string
        CONTACT_RATE_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> }
    }
}
