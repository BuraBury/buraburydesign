import ProjectCard from '../components/ProjectCard.tsx'
import { firstProjectLink, projects } from '../data/projects.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function Projects() {
    const { heading, items } = useTexts().projects

    return (
        <section id="projects" className="projects pt-projects-top">
            <h2 className="px-gutter pb-[clamp(1.75rem,3vw,2.75rem)] text-heading">
                <a href={firstProjectLink}>{heading}</a>
            </h2>
            {projects.map((project) => (
                <ProjectCard key={project.id} {...project} {...items[project.id]} />
            ))}
        </section>
    )
}
