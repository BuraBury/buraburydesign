import emblem from '../assets/emblem.svg'
import GrainGradient from '../components/GrainGradient.tsx'
import { heroGlows } from '../data/glows.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function Hero() {
    const { hero } = useTexts()

    return (
        <section className="flex flex-col gap-6 px-gutter pt-4 pb-8">
            <div className="relative isolate flex h-[clamp(25rem,35vw,33.75rem)] items-center justify-center bg-night">
                <GrainGradient glows={heroGlows} grain={0.13} moving />
                <img src={emblem} alt="" className="relative h-3/5 max-w-2/3 object-contain" />
            </div>
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
                <h1 className="-ml-[0.07em] font-wordmark text-wordmark leading-[0.95] tracking-normal">
                    BuraBury
                </h1>
                <p className="mb-3.5 max-w-75">{hero.lead}</p>
            </div>
        </section>
    )
}
