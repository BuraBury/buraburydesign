import { useEffect, useRef, useState } from 'react'
import { useTexts } from '../hooks/useTexts.ts'

// Without a start time, iOS shows an empty box until the video plays.
const withFirstFrame = (src: string) => `${src}#t=0.001`

const visibleEnoughToPlay = 0.25

type Props = { src: string; label: string; className: string }

export default function LoopingVideo({ src, label, className }: Props) {
    const { pause, play } = useTexts().projects
    const video = useRef<HTMLVideoElement>(null)
    const [isPlaying, setIsPlaying] = useState(false)
    const [visitorWantsPlay, setVisitorWantsPlay] = useState<boolean>()

    const start = () => void video.current!.play().catch(() => {})

    useEffect(() => {
        const autoplays = !matchMedia('(prefers-reduced-motion: reduce)').matches
        if (!(visitorWantsPlay ?? autoplays)) return
        const observer = new IntersectionObserver(
            (entries) => {
                const latest = entries.at(-1)
                if (!latest) return
                if (!latest.isIntersecting) video.current!.pause()
                else if (latest.intersectionRatio >= visibleEnoughToPlay) start()
            },
            { threshold: [0, visibleEnoughToPlay] },
        )
        observer.observe(video.current!)
        return () => observer.disconnect()
    }, [visitorWantsPlay])

    const toggle = () => {
        setVisitorWantsPlay(!isPlaying)
        if (isPlaying) video.current!.pause()
        else start()
    }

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
