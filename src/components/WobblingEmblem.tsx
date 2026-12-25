import { useEffect, useRef, useState, type AnimationEvent } from 'react'
import emblem from '../assets/emblem.svg'

const visibleEnoughToWobble = 0.5

// The page the visitor comes from first has to slide away.
const pauseAfterPageChange = 400

const isLinkToAbout = (target: EventTarget | null) =>
    target instanceof Element && target.closest('a[href="#about"]') !== null

const arrivedAtAbout = () => {
    const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
    return location.hash === '#about' && visit?.type === 'navigate'
}

const isInPlace = (element: Element) => !parseFloat(getComputedStyle(element).translate)

// An animation that ends at its very start has been scrolled backwards.
const hasRolledBack = ({ animationName, elapsedTime }: AnimationEvent) =>
    animationName === 'roll-away' && elapsedTime === 0

export default function WobblingEmblem() {
    const circle = useRef<HTMLDivElement>(null)
    const [move, setMove] = useState<'wobble' | 'bounce'>()

    useEffect(() => {
        let observer: IntersectionObserver | undefined
        const wobbleOnceVisible = () => {
            observer?.disconnect()
            observer = new IntersectionObserver(
                (entries) => {
                    if (!entries.at(-1)?.isIntersecting) return
                    observer?.disconnect()
                    setMove('wobble')
                },
                { threshold: visibleEnoughToWobble },
            )
            observer.observe(circle.current!)
        }
        const onClick = ({ target }: MouseEvent) => {
            if (isLinkToAbout(target) && isInPlace(circle.current!)) wobbleOnceVisible()
        }
        const arrival = arrivedAtAbout()
            ? setTimeout(wobbleOnceVisible, pauseAfterPageChange)
            : undefined
        addEventListener('click', onClick)
        return () => {
            clearTimeout(arrival)
            removeEventListener('click', onClick)
            observer?.disconnect()
        }
    }, [])

    return (
        <div
            ref={circle}
            onAnimationEnd={(event) => {
                if (hasRolledBack(event)) setMove((current) => current ?? 'bounce')
            }}
            className="about-emblem group flex-none self-end rounded-full"
        >
            <div
                data-wobbling={move === 'wobble' || undefined}
                data-bouncing={move === 'bounce' || undefined}
                onAnimationEnd={() => setMove(undefined)}
                className="flex size-full items-center justify-center rounded-full bg-orange transition-colors group-hover:bg-violet motion-safe:group-hover:animate-wobble motion-safe:data-bouncing:animate-bounce-back motion-safe:data-wobbling:animate-wobble"
            >
                <img
                    src={emblem}
                    alt=""
                    className="w-3/5 transition-[filter] group-hover:brightness-0"
                />
            </div>
        </div>
    )
}
