import type { CSSProperties } from 'react'
import type { Glow } from '../data/glows.ts'

type Props = { glows: Glow[]; moving?: boolean }

const goldenAngle = 2.4

const drift = (index: number) =>
    ({
        '--drift-x': `${Math.cos(index * goldenAngle) * 16}cqw`,
        '--drift-y': `${Math.sin(index * goldenAngle) * 26}cqh`,
        '--drift-duration': `${7 + ((index * 5) % 9) / 2}s`,
    }) as CSSProperties

export default function GrainGradient({ glows, moving = false }: Props) {
    return (
        <div aria-hidden="true" className="absolute inset-0 isolate">
            <div className="glows @container-size absolute inset-0 overflow-hidden bg-night">
                {glows.map(({ left, top, width, height, color, blur, opacity }, index) => (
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
                            ...(moving && drift(index)),
                        }}
                    />
                ))}
            </div>
            <div className="grain absolute opacity-25 mix-blend-soft-light" />
        </div>
    )
}
