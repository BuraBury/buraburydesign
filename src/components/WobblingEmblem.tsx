import { useEffect, useRef, useState, type AnimationEvent } from 'react'
import emblem from '../assets/emblem.svg'

// The circle's corner is down here once the page has scrolled to the section.
const bottomOfScreen = '-70% 0px 0px'

// The page the visitor comes from first has to slide away.
const pauseAfterPageChange = 400

const belowNavbar = '-10% 0px 0px'

const isLinkTo = (section: 'about' | 'contact', target: EventTarget | null) =>
    target instanceof Element && target.closest(`a[href="#${section}"]`) !== null

const arrivedAtAbout = () => {
    const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
    return location.hash === '#about' && visit?.type === 'navigate'
}

const isInPlace = (element: Element) => !parseFloat(getComputedStyle(element).translate)

export default function WobblingEmblem() {
    const circle = useRef<HTMLDivElement>(null)
    const [move, setMove] = useState<'bounce' | 'land'>()
    const [resting, setResting] = useState(false)

    useEffect(() => {
        let observer: IntersectionObserver | undefined
        const bounceOnArrival = () => {
            setResting(true)
            setMove(undefined)
            observer?.disconnect()
            observer = new IntersectionObserver(
                (entries) => {
                    if (!entries.at(-1)?.isIntersecting) return
                    observer?.disconnect()
                    setMove('bounce')
                },
                { rootMargin: bottomOfScreen, threshold: 0.5 },
            )
            observer.observe(circle.current!)
        }
        const restUntilPassed = () => {
            let seen = false
            setResting(true)
            setMove(undefined)
            observer?.disconnect()
            observer = new IntersectionObserver(
                (entries) => {
                    const visible = entries.at(-1)!.isIntersecting
                    if (seen && !visible) {
                        observer?.disconnect()
                        setResting(false)
                    }
                    seen ||= visible
                },
                { rootMargin: belowNavbar },
            )
            observer.observe(circle.current!)
        }
        const onClick = ({ target }: MouseEvent) => {
            if (isLinkTo('about', target)) bounceOnArrival()
            if (isLinkTo('contact', target) && isInPlace(circle.current!)) restUntilPassed()
        }
        const arrival = arrivedAtAbout()
            ? setTimeout(bounceOnArrival, pauseAfterPageChange)
            : undefined
        addEventListener('click', onClick)
        return () => {
            clearTimeout(arrival)
            removeEventListener('click', onClick)
            observer?.disconnect()
        }
    }, [])

    const onAnimationStart = ({ animationName }: AnimationEvent) => {
        if (animationName === 'fall') setMove(undefined)
    }

    const onAnimationEnd = ({ animationName, elapsedTime }: AnimationEvent) => {
        if (animationName === 'roll-away') return
        if (animationName === 'bounce-back') setResting(false)
        if (animationName !== 'fall') return setMove(undefined)
        // An animation that ends at its very start has been scrolled backwards.
        const isBackInPlace = elapsedTime === 0
        setMove((current) => current ?? (isBackInPlace ? 'bounce' : 'land'))
    }

    return (
        <div
            data-landing={move === 'land' || undefined}
            onAnimationStart={onAnimationStart}
            onAnimationEnd={onAnimationEnd}
            className="about-emblem motion-safe:data-landing:animate-land"
        >
            <div
                ref={circle}
                data-resting={resting || undefined}
                className="rolling-emblem group size-full rounded-full"
            >
                <div
                    data-bouncing={move === 'bounce' || undefined}
                    className="flex size-full items-center justify-center rounded-full bg-orange transition-colors group-hover:bg-violet motion-safe:group-hover:animate-wobble motion-safe:data-bouncing:animate-bounce-back"
                >
                    <img
                        src={emblem}
                        alt=""
                        className="w-3/5 transition-[filter] group-hover:brightness-0"
                    />
                </div>
            </div>
        </div>
    )
}
