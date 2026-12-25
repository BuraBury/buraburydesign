import Arrow from '../components/Arrow.tsx'
import GrainGradient from '../components/GrainGradient.tsx'
import LoopingVideo from '../components/LoopingVideo.tsx'
import { addressOf } from '../data/addresses.ts'
import { contactGlows } from '../data/glows.ts'
import { galleries, getProject, projectAfter, type ProjectId } from '../data/projects.ts'
import { useLanguage } from '../hooks/useLanguage.ts'
import { useTexts } from '../hooks/useTexts.ts'
import ContactPrompt from '../sections/ContactPrompt.tsx'
import Footer from '../sections/Footer.tsx'
import GarnizenGradients from '../sections/GarnizenGradients.tsx'
import Navbar from '../sections/Navbar.tsx'

const shapes = {
    tall: 'aspect-5/6',
    wide: 'aspect-8/5 sm:col-span-2',
    banner: 'aspect-21/10 sm:col-span-2',
    strip: 'aspect-10/3 sm:col-span-2',
}

const column =
    'mx-auto max-w-[calc(var(--container-project-page)+2*var(--spacing-gutter))] px-gutter'

export default function ProjectPage<Id extends ProjectId>({ id }: { id: Id }) {
    const language = useLanguage()
    const texts = useTexts().projects
    const { status, description, scope, gallery: labels } = texts.items[id]
    const { name, domain } = getProject(id)

    return (
        <>
            <Navbar />
            <main className="subpage">
                <div className={`${column} pt-hero-top`}>
                    <header className="grid gap-x-8 gap-y-4 border-t py-6 text-sm md:grid-cols-[1fr_2fr_auto]">
                        <h1 className="text-service">{name}</h1>
                        <p className="max-w-150">{description}</p>
                        <div className="md:w-50">
                            <ul>
                                {scope.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                            <p className="mt-4">{status}</p>
                            <a
                                href={`https://${domain}`}
                                className="group flex min-h-11 items-center justify-between gap-4 border-b font-medium"
                            >
                                {domain}
                                <Arrow />
                            </a>
                        </div>
                    </header>
                    <div className="grid grid-flow-dense gap-y-3 sm:grid-cols-2">
                        {galleries[id].map(
                            ({ id: item, src, shape = 'tall', isVideo, isOnRight }, index) => {
                                const isFirst = index === 0
                                const className = `rising ${shapes[shape]} ${isOnRight ? 'sm:col-start-2' : ''}`
                                return isVideo ? (
                                    <LoopingVideo
                                        key={item}
                                        src={src}
                                        label={labels[item]}
                                        className={className}
                                    />
                                ) : (
                                    <img
                                        key={item}
                                        src={src}
                                        alt={labels[item]}
                                        loading={isFirst ? 'eager' : 'lazy'}
                                        fetchPriority={isFirst ? 'high' : 'auto'}
                                        className={`w-full object-cover ${className}`}
                                    />
                                )
                            },
                        )}
                    </div>
                    {id === 'garnizen' && <GarnizenGradients />}
                </div>
                <div className="relative isolate mt-16 bg-night text-cream">
                    <GrainGradient glows={contactGlows} />
                    <div className={`${column} relative pt-6 pb-8`}>
                        <ContactPrompt />
                        <a
                            href={addressOf(projectAfter(id), language)}
                            className="group mt-8 mb-16 ml-auto flex min-h-11 w-fit items-center gap-3 border border-cream px-4 text-sm font-medium transition-colors hover:bg-cream hover:text-ink"
                        >
                            {texts.next}
                            <Arrow />
                        </a>
                        <Footer />
                    </div>
                </div>
            </main>
        </>
    )
}
