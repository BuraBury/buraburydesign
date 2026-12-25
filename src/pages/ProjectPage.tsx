import Arrow from '../components/Arrow.tsx'
import LoopingVideo from '../components/LoopingVideo.tsx'
import {
    findProject,
    projectAfter,
    projectPath,
    type GalleryItem,
    type ProjectId,
} from '../data/projects.ts'
import { useLanguage } from '../hooks/useLanguage.ts'
import { useTexts } from '../hooks/useTexts.ts'
import Footer from '../sections/Footer.tsx'
import GarnizenGradients from '../sections/GarnizenGradients.tsx'
import Navbar from '../sections/Navbar.tsx'

const shapes = {
    tall: 'aspect-5/6',
    wide: 'aspect-8/5 sm:col-span-2',
    banner: 'aspect-21/10 sm:col-span-2',
    strip: 'aspect-10/3 sm:col-span-2',
}

export default function ProjectPage({ id }: { id: ProjectId }) {
    const language = useLanguage()
    const texts = useTexts().projects
    const { status, description, scope } = texts.items[id]
    const { name, domain, ...project } = findProject(id)!
    const gallery: readonly GalleryItem[] = project.gallery
    const labels: Record<string, string> = texts.items[id].gallery

    return (
        <>
            <Navbar />
            <main className="mx-auto max-w-[calc(var(--container-project-page)+2*var(--spacing-gutter))] px-gutter pt-hero-top">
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
                    {gallery.map(({ id: item, src, shape = 'tall', isVideo, isOnRight }) => {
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
                                loading="lazy"
                                className={`w-full object-cover ${className}`}
                            />
                        )
                    })}
                </div>
                {id === 'garnizen' && <GarnizenGradients />}
                <a
                    href={projectPath(projectAfter(id), language)}
                    className="group mt-12 mb-16 ml-auto flex min-h-11 w-fit items-center gap-3 border px-4 text-sm font-medium transition-colors hover:bg-ink hover:text-cream"
                >
                    {texts.next}
                    <Arrow />
                </a>
                <div className="pb-8">
                    <Footer />
                </div>
            </main>
        </>
    )
}
