import type { ReactNode } from 'react'
import CloudeaArtwork from '../components/CloudeaArtwork.tsx'
import GarnizenArtwork from '../components/GarnizenArtwork.tsx'
import ProjectCard from '../components/ProjectCard.tsx'
import { addressOf } from '../data/addresses.ts'
import { projects, type ProjectId } from '../data/projects.ts'
import { useLanguage } from '../hooks/useLanguage.ts'
import { useTexts } from '../hooks/useTexts.ts'

const artworks: Record<ProjectId, ReactNode> = {
    cloudea: <CloudeaArtwork />,
    garnizen: <GarnizenArtwork />,
}

export default function Projects() {
    const language = useLanguage()
    const { heading, open, items } = useTexts().projects

    return (
        <section id="projects" className="projects">
            <h2 className="sr-only">{heading}</h2>
            {projects.map((project) => (
                <ProjectCard
                    key={project.id}
                    {...project}
                    {...items[project.id]}
                    artwork={artworks[project.id]}
                    href={addressOf(project.id, language)}
                    linkLabel={open}
                />
            ))}
        </section>
    )
}
