export const serviceIds = ['website', 'logo', 'brand', 'social'] as const

export type ServiceId = (typeof serviceIds)[number]

export const startingPrices: Record<ServiceId, number> = {
    website: 1500,
    logo: 500,
    brand: 1000,
    social: 320,
}
