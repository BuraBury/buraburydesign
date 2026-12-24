export type Glow = {
    left: number
    top: number
    width: number
    height: number
    color: string
    blur: number
    opacity?: number
}

export const heroGlows: Glow[] = [
    { left: -10, top: -14, width: 70, height: 40, color: '#3a3022', blur: 60 },
    { left: -26, top: 30, width: 44, height: 30, color: '#ee5a1c', blur: 60 },
    { left: -18, top: 39, width: 24, height: 13, color: '#ff9a1f', blur: 42 },
    { left: 30, top: 74, width: 70, height: 34, color: '#5b5348', blur: 60, opacity: 0.55 },
    { left: 72, top: -12, width: 48, height: 32, color: '#b58fdb', blur: 60, opacity: 0.85 },
    { left: 84, top: 82, width: 36, height: 26, color: '#ec4e1a', blur: 60, opacity: 0.9 },
]

export const contactGlows: Glow[] = [
    { left: -10, top: -20, width: 60, height: 60, color: '#3a3022', blur: 70 },
    { left: -14, top: 34, width: 32, height: 42, color: '#ee5a1c', blur: 70 },
    { left: -8, top: 48, width: 18, height: 20, color: '#ff9a1f', blur: 50 },
    { left: 30, top: 70, width: 50, height: 50, color: '#5b5348', blur: 80, opacity: 0.6 },
    { left: 82, top: -14, width: 34, height: 44, color: '#b58fdb', blur: 70, opacity: 0.85 },
]
