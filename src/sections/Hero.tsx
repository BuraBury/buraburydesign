import GrainGradient from '../components/GrainGradient.tsx'
import { heroGlows } from '../data/glows.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function Hero() {
    const { hero } = useTexts()

    return (
        <section className="flex flex-col gap-6 px-gutter pt-4 pb-8">
            <div className="relative isolate h-[clamp(25rem,35vw,33.75rem)] bg-[#b9b2a5]">
                <GrainGradient glows={heroGlows} grain={0.14} moving />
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
