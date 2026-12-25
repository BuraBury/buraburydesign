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
// React listens for the prefixed event, because jsdom has no AnimationEvent.
const endAnimation = () => fireEvent(circle(), new Event('webkitAnimationEnd', { bubbles: true }))
const rollAnimationEnds = (elapsedTime: number) =>
    fireEvent(
        circle().parentElement!,
        Object.assign(new Event('webkitAnimationEnd', { bubbles: true }), {
            animationName: 'roll-away',
            elapsedTime,
        }),
    )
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

it('wobbles once the page has scrolled to it from the about link, each time', () => {
    for (let visit = 0; visit < 2; visit++) {
        fireEvent.click(screen.getByText('About me'))
        expect(circle()).not.toHaveAttribute('data-wobbling')
        scrollIntoView()
        expect(circle()).toHaveAttribute('data-wobbling')
        endAnimation()
        expect(circle()).not.toHaveAttribute('data-wobbling')
    }
})

it('stays still when the visitor scrolls past it or follows another link', () => {
    scrollIntoView()
    fireEvent.click(screen.getByText('Contact'))
    scrollIntoView()
    expect(circle()).not.toHaveAttribute('data-wobbling')
})

it('bounces once it has rolled back to its place, but not once it has rolled away', () => {
    rollAnimationEnds(1)
    expect(circle()).not.toHaveAttribute('data-bouncing')
    rollAnimationEnds(0)
    expect(circle()).toHaveAttribute('data-bouncing')
    endAnimation()
    expect(circle()).not.toHaveAttribute('data-bouncing')
})
