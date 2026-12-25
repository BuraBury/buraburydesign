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
    { left: 12, top: -42, width: 76, height: 66, color: '#b58fdb', blur: 60, opacity: 0.8 },
    { left: 30, top: -34, width: 40, height: 40, color: '#d9bff0', blur: 50, opacity: 0.55 },
    { left: -14, top: 62, width: 46, height: 56, color: '#4a3560', blur: 70, opacity: 0.8 },
    { left: 68, top: 60, width: 46, height: 56, color: '#3a3022', blur: 60 },
    { left: 58, top: 88, width: 28, height: 26, color: '#ee5a1c', blur: 55, opacity: 0.9 },
    { left: -8, top: -16, width: 24, height: 38, color: '#d42a1e', blur: 50, opacity: 0.8 },
]

export const contactGlows: Glow[] = [
    { left: 14, top: -46, width: 72, height: 58, color: '#b58fdb', blur: 70, opacity: 0.6 },
    { left: -14, top: 58, width: 44, height: 56, color: '#4a3560', blur: 80, opacity: 0.8 },
    { left: 68, top: 56, width: 46, height: 56, color: '#3a3022', blur: 70 },
    { left: 34, top: 90, width: 26, height: 26, color: '#ee5a1c', blur: 60, opacity: 0.9 },
]
