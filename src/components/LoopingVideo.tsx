import { useEffect, useRef, useState } from 'react'
import { useTexts } from '../hooks/useTexts.ts'

// Without a start time, iOS shows an empty box until the video plays.
const withFirstFrame = (src: string) => `${src}#t=0.001`

type Props = { src: string; label: string; className: string }

export default function LoopingVideo({ src, label, className }: Props) {
    const { pause, play } = useTexts().projects
    const video = useRef<HTMLVideoElement>(null)
    const [isPlaying, setIsPlaying] = useState(false)

    const start = () => void video.current!.play().catch(() => {})

    useEffect(() => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const observer = new IntersectionObserver(
            ([{ isIntersecting }]) => {
                if (!isIntersecting) return
                observer.disconnect()
                start()
            },
            { threshold: 0.25 },
        )
        observer.observe(video.current!)
        return () => observer.disconnect()
    }, [])

    const toggle = () => (isPlaying ? video.current!.pause() : start())

    return (
        <button
            type="button"
            aria-label={`${isPlaying ? pause : play}: ${label}`}
            onClick={toggle}
            className={`cursor-pointer ${className}`}
        >
            <video
                ref={video}
                src={withFirstFrame(src)}
                muted
                loop
                playsInline
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="size-full object-cover"
            />
        </button>
    )
}
