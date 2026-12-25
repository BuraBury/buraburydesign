import { useLocation } from '@tanstack/react-router'
import type { CSSProperties } from 'react'
import emblem from '../assets/emblem.svg'
import ButtonLink from '../components/ButtonLink.tsx'
import DarkLinksOverEmblem from '../components/DarkLinksOverEmblem.tsx'
import GrainGradient from '../components/GrainGradient.tsx'
import { sectionLink } from '../data/addresses.ts'
import { heroGlows } from '../data/glows.ts'
import { spacedWordmark, wordmark } from '../data/links.ts'
import { useTexts } from '../hooks/useTexts.ts'

const wordmarkStyle = '-ml-[0.04em] w-max font-display font-black text-wordmark tracking-normal'

const enterOrder = (index: number) => ({ '--enter-order': index }) as CSSProperties

export default function Hero() {
    const { hero } = useTexts()
    const { pathname } = useLocation()

    return (
        <section className="flex flex-col overflow-x-clip gap-hero-gap px-gutter pb-hero-bottom">
            <div className="hero-frame relative -mx-gutter -mt-navbar flex items-center pt-navbar justify-center">
                <GrainGradient glows={heroGlows} moving />
                <img
                    src={emblem}
                    alt=""
                    className="hero-emblem relative h-3/5 max-w-2/3 object-contain"
                />
                <DarkLinksOverEmblem />
            </div>
            <div className="wordmark-track pointer-events-none absolute inset-x-gutter bottom-0 z-11">
                <h1 aria-label={wordmark} className={`hero-wordmark ${wordmarkStyle}`}>
                    {[...spacedWordmark].map((letter, index) => (
                        <span
                            key={index}
                            className="inline-block whitespace-pre"
                            style={enterOrder(index)}
                        >
                            {letter}
                        </span>
                    ))}
                </h1>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
                <div aria-hidden="true" className={`invisible self-start ${wordmarkStyle}`}>
                    {spacedWordmark}
                </div>
                <div className="hero-lead mb-3.5 max-w-75">
                    <p>{hero.lead}</p>
                    <ButtonLink
                        href={sectionLink('contact', pathname)}
                        className="mt-4 whitespace-nowrap"
                    >
                        {hero.invite}
                    </ButtonLink>
                </div>
            </div>
        </section>
    )
}
