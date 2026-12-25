import { useLayoutEffect, useRef } from 'react'
import { useTexts } from '../hooks/useTexts.ts'

export default function ThankYou() {
    const { heading, text } = useTexts().contact.sent
    const headingRef = useRef<HTMLHeadingElement>(null)

    useLayoutEffect(() => {
        headingRef.current?.focus()
    }, [])

    return (
        <div className="flex min-h-[min(20rem,45svh)] flex-col justify-center gap-3">
            <h3
                ref={headingRef}
                tabIndex={-1}
                className="headline text-3xl leading-[1.1] outline-none"
            >
                {heading}
            </h3>
            <p>{text}</p>
        </div>
    )
}
