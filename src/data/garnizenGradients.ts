type Glow = {
    color: string
    left: number
    top: number
    width: number
    height: number
    blur: number
    opacity?: number
}

export const artboard = { width: 384, height: 480 }

export const drifts = [
    { x: 70, y: 50, scale: 1.15, seconds: 14 },
    { x: -60, y: 70, scale: 0.9, seconds: 18 },
    { x: 50, y: -60, scale: 1.2, seconds: 16 },
    { x: -70, y: -40, scale: 1.1, seconds: 21 },
]

const plum: Glow[] = [
    { color: '#743c3c', left: -80, top: -40, width: 340, height: 300, blur: 70 },
    { color: '#b78e8a', left: 200, top: 120, width: 260, height: 220, blur: 70, opacity: 0.8 },
    { color: '#171615', left: -40, top: 300, width: 300, height: 240, blur: 70, opacity: 0.8 },
    { color: '#b97858', left: 240, top: 360, width: 200, height: 180, blur: 60, opacity: 0.8 },
]

const olive: Glow[] = [
    { color: '#9a897a', left: 140, top: -60, width: 320, height: 260, blur: 70, opacity: 0.8 },
    { color: '#5b4131', left: -100, top: 160, width: 300, height: 260, blur: 70 },
    { color: '#b97858', left: 220, top: 240, width: 220, height: 200, blur: 60, opacity: 0.85 },
    { color: '#29231f', left: 0, top: 380, width: 320, height: 220, blur: 70, opacity: 0.85 },
]

const cream: Glow[] = [
    { color: '#f4efe7', left: -60, top: -40, width: 320, height: 260, blur: 60 },
    { color: '#b78e8a', left: 220, top: 60, width: 260, height: 220, blur: 70, opacity: 0.6 },
    { color: '#d1c3b3', left: -60, top: 260, width: 280, height: 240, blur: 60 },
    { color: '#b97858', left: 240, top: 360, width: 200, height: 180, blur: 70, opacity: 0.45 },
]

const onDark = { text: '#e8dfd1', grain: 'opacity-55 mix-blend-overlay' }
const onLight = { text: '#481c1d', grain: 'opacity-22 mix-blend-multiply' }

export const garnizenGradients = [
    {
        id: 'plum',
        quote: 'Ciało. Skóra.\nRównowaga. Ty.',
        ground: '#40252e',
        glows: plum,
        ...onDark,
    },
    {
        id: 'olive',
        quote: 'Wiedza spotyka się\nz uważnością.',
        ground: '#3f4031',
        glows: olive,
        ...onDark,
    },
    {
        id: 'cream',
        quote: 'Przestrzeń,\nktóra zwalnia.',
        ground: '#e8dfd1',
        glows: cream,
        ...onLight,
    },
] as const

export type GarnizenGradient = (typeof garnizenGradients)[number]
