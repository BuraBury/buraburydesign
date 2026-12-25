import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import LoopingVideo from './LoopingVideo.tsx'

vi.mock('../hooks/useTexts.ts', () => ({
    useTexts: () => ({ projects: { pause: 'Pause the video', play: 'Play the video' } }),
}))

it('plays and pauses when clicked', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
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
    render(<LoopingVideo src="/film.mp4" label="Two phones" className="" />)

    fireEvent.click(screen.getByRole('button', { name: 'Play the video: Two phones' }))
    fireEvent.click(screen.getByRole('button', { name: 'Pause the video: Two phones' }))

    expect(screen.getByRole('button', { name: 'Play the video: Two phones' })).toBeInTheDocument()
})
