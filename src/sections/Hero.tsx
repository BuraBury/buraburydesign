import { Fragment, type CSSProperties } from 'react'
import emblem from '../assets/emblem.svg'
import GrainGradient from '../components/GrainGradient.tsx'
import { heroGlows } from '../data/glows.ts'
import { useTexts } from '../hooks/useTexts.ts'

const wordmark = 'BuraBury'

const enterOrder = (index: number) => ({ '--enter-order': index }) as CSSProperties

export default function Hero() {
    const { hero } = useTexts()

    return (
        <section className="flex flex-col overflow-x-clip gap-6 px-gutter pt-4 pb-8">
            <div className="hero-frame relative flex h-hero items-center justify-center">
                <div className="hero-backdrop absolute inset-0 isolate bg-night">
                    <GrainGradient glows={heroGlows} grain={0.13} moving />
                </div>
                <img
                    src={emblem}
                    alt=""
                    className="hero-emblem relative h-3/5 max-w-2/3 object-contain"
                />
            </div>
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
                <h1
                    aria-label={wordmark}
                    className="hero-wordmark -ml-[0.07em] font-wordmark text-wordmark leading-[0.95] tracking-normal"
                >
                    {[...wordmark].map((letter, index) => (
                        <span key={index} className="inline-block" style={enterOrder(index)}>
                            {letter}
                        </span>
                    ))}
                </h1>
                <p className="hero-lead mb-3.5 max-w-75">
                    {hero.lead.split(' ').map((word, index) => (
                        <Fragment key={index}>
                            <span className="inline-block" style={enterOrder(index)}>
                                {word}
                            </span>{' '}
                        </Fragment>
                    ))}
                </p>
            </div>
        </section>
    )
}
