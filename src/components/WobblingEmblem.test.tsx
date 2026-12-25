import { act, fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import WobblingEmblem from './WobblingEmblem.tsx'

type Observe = (entries: Partial<IntersectionObserverEntry>[]) => void

let notify: Observe | undefined

class FakeIntersectionObserver {
    private readonly callback: Observe
    constructor(callback: Observe) {
        this.callback = callback
    }
    observe() {
        notify = this.callback
    }
    disconnect() {
        notify = undefined
    }
}

const scrollIntoView = () => act(() => notify?.([{ isIntersecting: true }]))
const scrollPast = () => act(() => notify?.([{ isIntersecting: false }]))
// React listens for the prefixed event, because jsdom has no AnimationEvent.
const endAnimation = (animationName = 'land') =>
    fireEvent(
        circle(),
        Object.assign(new Event('webkitAnimationEnd', { bubbles: true }), { animationName }),
    )
const fireFallEvent = (type: string, elapsedTime: number) =>
    fireEvent(
        circle().parentElement!,
        Object.assign(new Event(type, { bubbles: true }), { animationName: 'fall', elapsedTime }),
    )
const leavesItsPlace = () => fireFallEvent('webkitAnimationStart', 0)
const landsOnTheEdge = () => fireFallEvent('webkitAnimationEnd', 1)
const comesBack = () => fireFallEvent('webkitAnimationEnd', 0)
const circle = () => screen.getByAltText('').parentElement!

beforeEach(() => {
    notify = undefined
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    vi.spyOn(performance, 'getEntriesByType').mockReturnValue([])
    render(
        <>
            <a href="#about">About me</a>
            <a href="#contact">Contact</a>
            <WobblingEmblem />
        </>,
    )
})

it('only bounces once the about link has scrolled to it, each time', () => {
    const rollingEmblem = circle().parentElement!

    for (let visit = 0; visit < 2; visit++) {
        fireEvent.click(screen.getByText('About me'))
        expect(circle()).not.toHaveAttribute('data-bouncing')
        expect(rollingEmblem).toHaveAttribute('data-resting')
        scrollIntoView()
        expect(circle()).toHaveAttribute('data-bouncing')
        endAnimation('bounce-back')
        expect(circle()).not.toHaveAttribute('data-bouncing')
        expect(rollingEmblem).not.toHaveAttribute('data-resting')
    }
})

it('stays still when the visitor scrolls past it or follows another link', () => {
    scrollIntoView()
    fireEvent.click(screen.getByText('Contact'))
    scrollIntoView()
    expect(circle()).not.toHaveAttribute('data-bouncing')
})

it('bounces softly where it lands, and fully once it is back in its place', () => {
    const emblem = circle().parentElement!.parentElement!

    leavesItsPlace()
    landsOnTheEdge()
    expect(emblem).toHaveAttribute('data-landing')
    expect(circle()).not.toHaveAttribute('data-bouncing')
    endAnimation()
    expect(emblem).not.toHaveAttribute('data-landing')

    comesBack()
    expect(circle()).toHaveAttribute('data-bouncing')
    expect(emblem).not.toHaveAttribute('data-landing')
})

it('stops bouncing as soon as it leaves its place again', () => {
    comesBack()
    leavesItsPlace()
    expect(circle()).not.toHaveAttribute('data-bouncing')
})

it('rests while the contact link scrolls past it, and moves again afterwards', () => {
    const rollingEmblem = circle().parentElement!

    fireEvent.click(screen.getByText('Contact'))
    scrollPast()
    scrollIntoView()
    expect(rollingEmblem).toHaveAttribute('data-resting')
    scrollPast()
    expect(rollingEmblem).not.toHaveAttribute('data-resting')
})
