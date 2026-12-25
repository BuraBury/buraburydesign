import type { CSSProperties } from 'react'
import grainImage from '../assets/projects/garnizen-grain.svg'
import { artboard, drifts, type GarnizenGradient } from '../data/garnizenGradients.ts'

const scaled = (value: number) => `${(value / artboard.width) * 100}cqw`

const driftStyle = ({ x, y, scale, seconds }: (typeof drifts)[number]) =>
    ({
        '--drift-x': scaled(x),
        '--drift-y': scaled(y),
        '--drift-scale': scale,
        '--drift-duration': `${seconds}s`,
    }) as CSSProperties

export default function MoodGradient({ gradient }: { gradient: GarnizenGradient }) {
    const { quote, ground, glows, text, grain } = gradient

    return (
        <div
            className="@container relative isolate aspect-4/5 overflow-hidden"
            style={{ background: ground, color: text }}
        >
            {glows.map(({ color, left, top, width, height, blur, opacity }, index) => (
                <div
                    key={color}
                    aria-hidden="true"
                    className="absolute rounded-[50%] motion-safe:animate-mood"
                    style={{
                        left: scaled(left),
                        top: scaled(top),
                        width: scaled(width),
                        height: scaled(height),
                        background: color,
                        filter: `blur(${scaled(blur)})`,
                        opacity,
                        ...driftStyle(drifts[index]),
                    }}
                />
            ))}
            <div
                aria-hidden="true"
                className={`absolute inset-0 bg-size-[100%_100%] ${grain}`}
                style={{ backgroundImage: `url("${grainImage}")` }}
            />
            <p
                lang="pl"
                className="absolute bottom-0 font-garnizen leading-[1.15] whitespace-pre-line"
                style={{ padding: scaled(32), fontSize: scaled(34) }}
            >
                {quote}
            </p>
        </div>
    )
}
