import emblem from '../assets/emblem.svg'
import { sections } from '../data/addresses.ts'
import { useTexts } from '../hooks/useTexts.ts'

/** A dark copy of the navbar links, cut to the shape of the emblem that scrolls behind them. */
export default function DarkLinksOverEmblem() {
    const { nav } = useTexts()

    return (
        <div
            aria-hidden="true"
            className="emblem-shape pointer-events-none absolute inset-0 z-11 hidden wide-navbar:block"
            style={{ maskImage: `url("${emblem}")` }}
        >
            <div className="absolute inset-0">
                <div className="sticky top-0 flex h-navbar items-center justify-center gap-x-8 text-sm">
                    {sections.map((section) => (
                        <span key={section}>{nav[section]}</span>
                    ))}
                </div>
            </div>
        </div>
    )
}
