import { useLocation } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import CloudeaArtwork from '../components/CloudeaArtwork.tsx'
import GarnizenArtwork from '../components/GarnizenArtwork.tsx'
import ProjectCard from '../components/ProjectCard.tsx'
import { addressOf, sectionLink } from '../data/addresses.ts'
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
    const { pathname } = useLocation()

    return (
        <section id="projects" className="projects pt-projects-top">
            <h2 className="px-gutter pb-[clamp(1.75rem,3vw,2.75rem)] text-center text-heading">
                <a href={sectionLink('projects', pathname)}>{heading}</a>
            </h2>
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
