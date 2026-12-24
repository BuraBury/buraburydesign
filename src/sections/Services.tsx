import { serviceIds } from '../data/services.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function Services() {
    const { heading, items } = useTexts().services

    return (
        <section
            id="services"
            className="flex flex-wrap gap-x-16 gap-y-8 bg-paper px-gutter py-section"
        >
            <h2 className="flex-[1_1_18.75rem] text-heading">{heading}</h2>
            <div className="min-w-0 flex-[1.5_1_20rem] border-t">
                {serviceIds.map((id, index) => (
                    <details
                        key={id}
                        name="services"
                        open={index === 0}
                        className="group service border-b"
                    >
                        <summary className="flex min-h-[clamp(4.25rem,6vw,5.5rem)] cursor-pointer list-none items-center gap-5 [&::-webkit-details-marker]:hidden">
                            <PlusIcon />
                            <h3 className="text-service leading-[1.15]">{items[id].name}</h3>
                        </summary>
                        <div className="min-h-0 overflow-hidden">
                            <p className="max-w-130 pb-7 pl-11">{items[id].text}</p>
                        </div>
                    </details>
                ))}
            </div>
        </section>
    )
}

function PlusIcon() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.3"
            className="size-6 flex-none"
        >
            <path d="M2 12h20" />
            <path
                d="M12 2v20"
                className="origin-center transition-[rotate] duration-400 ease-in-out group-open:rotate-90 motion-reduce:transition-none"
            />
        </svg>
    )
}
