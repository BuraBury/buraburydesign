import { useId, type CSSProperties } from 'react'
import type { Glow } from '../data/glows.ts'

type Props = { glows: Glow[]; grain: number; moving?: boolean }

const grey = '1.3 1.3 1.3 0 -1.45'
const greyscaleNoise = `${grey} ${grey} ${grey} 0 0 0 0 1`

const goldenAngle = 2.4

const drift = (index: number) =>
    ({
        '--drift-x': `${Math.cos(index * goldenAngle) * 16}cqw`,
        '--drift-y': `${Math.sin(index * goldenAngle) * 26}cqh`,
        animationDuration: `${14 + ((index * 5) % 9)}s`,
    }) as CSSProperties

export default function GrainGradient({ glows, grain, moving = false }: Props) {
    const filterId = useId()

    return (
        <div aria-hidden="true" className="@container-size absolute inset-0 overflow-hidden">
            {glows.map(({ left, top, width, height, color, blur, opacity, rotate = 0 }, index) => (
                <div
                    key={`${left} ${top}`}
                    className={`absolute rounded-[50%] ${moving ? 'motion-safe:animate-blob' : ''}`}
                    style={{
                        left: `${left}%`,
                        top: `${top}%`,
                        width: `${width}%`,
                        height: `${height}%`,
                        background: color,
                        filter: `blur(min(${blur}px, 7vw))`,
                        opacity,
                        rotate: `${rotate}deg`,
                        ...(moving && drift(index)),
                    }}
                />
            ))}
            <svg
                className="absolute inset-0 size-full mix-blend-hard-light"
                style={{ opacity: grain }}
            >
                <filter
                    id={filterId}
                    x="0"
                    y="0"
                    width="100%"
                    height="100%"
                    colorInterpolationFilters="sRGB"
                >
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.7"
                        numOctaves="2"
                        stitchTiles="stitch"
                    />
                    <feColorMatrix type="matrix" values={greyscaleNoise} />
                </filter>
                <rect width="100%" height="100%" filter={`url(#${filterId})`} />
            </svg>
        </div>
    )
}
