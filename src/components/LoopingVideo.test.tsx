import { act, fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import LoopingVideo from './LoopingVideo.tsx'

vi.mock('../hooks/useTexts.ts', () => ({
    useTexts: () => ({ projects: { pause: 'Pause the video', play: 'Play the video' } }),
}))

type Observe = (entries: Partial<IntersectionObserverEntry>[]) => void

const observers = new Set<Observe>()

class FakeIntersectionObserver {
    private readonly callback: Observe
    constructor(callback: Observe) {
        this.callback = callback
    }
    observe() {
        observers.add(this.callback)
    }
    disconnect() {
        observers.delete(this.callback)
    }
}

const scrollTo = (intersectionRatio: number) =>
    act(() => {
        const entry = { intersectionRatio, isIntersecting: intersectionRatio > 0 }
        observers.forEach((notify) => notify([entry]))
    })

function renderVideo({ reducedMotion = false } = {}) {
    vi.stubGlobal('matchMedia', () => ({ matches: reducedMotion }))
    render(<LoopingVideo src="/film.mp4" label="Two phones" className="" />)
}

const playButton = () => screen.getByRole('button', { name: 'Play the video: Two phones' })
const pauseButton = () => screen.getByRole('button', { name: 'Pause the video: Two phones' })

beforeEach(() => {
    observers.clear()
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(async function (
        this: HTMLMediaElement,
    ) {
        fireEvent.play(this)
    })
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function (
        this: HTMLMediaElement,
    ) {
        fireEvent.pause(this)
    })
})

it('plays and pauses when clicked', () => {
    renderVideo({ reducedMotion: true })

    fireEvent.click(playButton())
    fireEvent.click(pauseButton())

    expect(playButton()).toBeInTheDocument()
})

it('plays on entering the screen, pauses on leaving and resumes on return', () => {
    renderVideo()
    expect(playButton()).toBeInTheDocument()

    scrollTo(0.25)
    expect(pauseButton()).toBeInTheDocument()

    scrollTo(0)
    expect(playButton()).toBeInTheDocument()

    scrollTo(0.5)
    expect(pauseButton()).toBeInTheDocument()
})

it('keeps its state while less than a quarter is visible', () => {
    renderVideo()

    scrollTo(0.1)
    expect(playButton()).toBeInTheDocument()

    scrollTo(0.5)
    scrollTo(0.1)
    expect(pauseButton()).toBeInTheDocument()
})

it('stays paused after the visitor pauses it and scrolls away and back', () => {
    renderVideo()
    scrollTo(1)
    fireEvent.click(pauseButton())

    scrollTo(0)
    scrollTo(1)

    expect(playButton()).toBeInTheDocument()
})

it('with reduced motion, plays only once the visitor starts it and still pauses off screen', () => {
    renderVideo({ reducedMotion: true })
    scrollTo(1)
    expect(playButton()).toBeInTheDocument()

    fireEvent.click(playButton())
    expect(pauseButton()).toBeInTheDocument()

    scrollTo(0)
    expect(playButton()).toBeInTheDocument()
})
