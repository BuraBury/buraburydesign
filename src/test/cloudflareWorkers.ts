import { vi } from 'vitest'

export const env = {
    GMAIL_ADDRESS: 'paulina@example.com',
    GMAIL_APP_PASSWORD: 'app-password',
    CONTACT_RATE_LIMIT: { limit: vi.fn() },
}
