export const serviceIds = ['logo', 'brand', 'website', 'social'] as const

export type ServiceId = (typeof serviceIds)[number]
