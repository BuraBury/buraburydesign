import Arrow from '../components/Arrow.tsx'
import GrainGradient from '../components/GrainGradient.tsx'
import { addressOf } from '../data/addresses.ts'
import { contactGlows } from '../data/glows.ts'
import { getProject, projectAfter, type ProjectId } from '../data/projects.ts'
import { useLanguage } from '../hooks/useLanguage.ts'
import { useTexts } from '../hooks/useTexts.ts'
import ContactPrompt from '../sections/ContactPrompt.tsx'
import Footer from '../sections/Footer.tsx'
import GarnizenGradients from '../sections/GarnizenGradients.tsx'
import Navbar from '../sections/Navbar.tsx'
import ProjectGallery from '../sections/ProjectGallery.tsx'

const column =
    'mx-auto max-w-[calc(var(--container-project-page)+2*var(--spacing-gutter))] px-gutter'

export default function ProjectPage({ id }: { id: ProjectId }) {
    const language = useLanguage()
    const texts = useTexts().projects
    const { description, scope } = texts.items[id]
    const { name, domain } = getProject(id)

    return (
        <>
            <Navbar />
            <main className="subpage">
                <div className={column}>
                    <header className="grid gap-x-8 gap-y-4 py-6 text-sm max-md:grid-cols-[1fr_minmax(min-content,1fr)] max-md:grid-rows-[auto_1fr] max-md:gap-x-5 md:grid-cols-[1fr_2fr_auto]">
                        <h1 className="text-service">{name}</h1>
                        <p className="max-w-150 self-end">{description}</p>
                        <div className="flex flex-col max-md:col-start-2 max-md:row-span-2 max-md:row-start-1 md:w-50">
                            <ul className="mb-9">
                                {scope.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                            <a
                                href={`https://${domain}`}
                                className="group mt-auto mb-1.25 flex min-h-11 items-center justify-between gap-2 border-b font-normal whitespace-nowrap"
                            >
                                {domain}
                                <Arrow />
                            </a>
                        </div>
                    </header>
                    <ProjectGallery id={id} />
                    {id === 'garnizen' && <GarnizenGradients />}
                    <a
                        href={addressOf(projectAfter(id), language)}
                        className="group mt-10 ml-auto flex min-h-11 w-50 items-center justify-between gap-4 border-b text-sm font-normal"
                    >
                        {texts.next}
                        <Arrow />
                    </a>
                </div>
                <div className="relative isolate mt-16 bg-night text-cream">
                    <GrainGradient glows={contactGlows} />
                    <div className={`${column} relative grid gap-10 pt-6 pb-8`}>
                        <ContactPrompt />
                        <Footer />
                    </div>
                </div>
            </main>
        </>
    )
}
