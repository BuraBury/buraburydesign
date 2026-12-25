import { useLocation } from '@tanstack/react-router'
import { Fragment, type CSSProperties } from 'react'
import emblem from '../assets/emblem.svg'
import ButtonLink from '../components/ButtonLink.tsx'
import GrainGradient from '../components/GrainGradient.tsx'
import { sectionLink } from '../data/addresses.ts'
import { heroGlows } from '../data/glows.ts'
import { wordmark } from '../data/links.ts'
import { useTexts } from '../hooks/useTexts.ts'

const wordmarkStyle = '-ml-[0.07em] w-max font-wordmark text-wordmark tracking-normal'

const enterOrder = (index: number) => ({ '--enter-order': index }) as CSSProperties

export default function Hero() {
    const { contact, hero } = useTexts()
    const { pathname } = useLocation()

    return (
        <section className="flex flex-col overflow-x-clip gap-hero-gap px-gutter pt-hero-top pb-hero-bottom">
            <div className="hero-frame relative -mx-gutter flex h-hero items-center justify-center">
                <GrainGradient glows={heroGlows} moving />
                <img
                    src={emblem}
                    alt=""
                    className="hero-emblem relative h-3/5 max-w-2/3 object-contain"
                />
            </div>
            <div className="wordmark-track pointer-events-none absolute inset-x-gutter bottom-0 z-11">
                <h1 aria-label={wordmark} className={`hero-wordmark ${wordmarkStyle}`}>
                    {[...wordmark].map((letter, index) => (
                        <span key={index} className="inline-block" style={enterOrder(index)}>
                            {letter}
                        </span>
                    ))}
                </h1>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
                <div aria-hidden="true" className={`invisible self-start ${wordmarkStyle}`}>
                    {wordmark}
                </div>
                <div className="mb-3.5 max-w-75">
                    <p className="hero-lead">
                        {hero.lead.split(' ').map((word, index) => (
                            <Fragment key={index}>
                                <span className="inline-block" style={enterOrder(index)}>
                                    {word}
                                </span>{' '}
                            </Fragment>
                        ))}
                    </p>
                    <ButtonLink
                        href={sectionLink('contact', pathname)}
                        className="hero-button mt-4 whitespace-nowrap"
                    >
                        {contact.invite}
                    </ButtonLink>
                </div>
            </div>
        </section>
    )
}
