export type Glow = {
    left: number
    top: number
    width: number
    height: number
    color: string
    blur: number
    opacity?: number
    rotate?: number
}

export const heroGlows: Glow[] = [
    { left: -15, top: -25, width: 90, height: 55, color: '#f1e4be', blur: 60 },
    { left: 55, top: -20, width: 60, height: 42, color: '#cfc9be', blur: 60 },
    {
        left: 20,
        top: 12,
        width: 50,
        height: 16,
        color: '#a8a299',
        blur: 45,
        opacity: 0.8,
        rotate: 14,
    },
    {
        left: -10,
        top: 42,
        width: 120,
        height: 40,
        color: '#2a2118',
        blur: 60,
        opacity: 0.95,
        rotate: 8,
    },
    {
        left: 35,
        top: 38,
        width: 60,
        height: 28,
        color: '#3a3022',
        blur: 55,
        opacity: 0.9,
        rotate: 14,
    },
    { left: -14, top: 34, width: 26, height: 34, color: '#ee5a1c', blur: 50 },
    { left: -8, top: 48, width: 16, height: 16, color: '#ff9a1f', blur: 36 },
    { left: -16, top: 82, width: 80, height: 34, color: '#2a2118', blur: 50, opacity: 0.95 },
    { left: 20, top: 84, width: 50, height: 30, color: '#17130f', blur: 50 },
    {
        left: 86,
        top: 54,
        width: 28,
        height: 26,
        color: '#b58fdb',
        blur: 46,
        opacity: 0.95,
        rotate: 20,
    },
    { left: 50, top: 82, width: 36, height: 40, color: '#ec4e1a', blur: 50 },
    { left: 82, top: 84, width: 34, height: 34, color: '#221a14', blur: 40 },
    { left: 95, top: -4, width: 16, height: 24, color: '#f28a2a', blur: 44, opacity: 0.9 },
]

export const contactGlows: Glow[] = [
    { left: -10, top: -20, width: 60, height: 60, color: '#3a3022', blur: 70 },
    { left: -14, top: 34, width: 32, height: 42, color: '#ee5a1c', blur: 70 },
    { left: -8, top: 48, width: 18, height: 20, color: '#ff9a1f', blur: 50 },
    { left: 30, top: 70, width: 50, height: 50, color: '#5b5348', blur: 80, opacity: 0.6 },
    { left: 82, top: -14, width: 34, height: 44, color: '#b58fdb', blur: 70, opacity: 0.85 },
]
