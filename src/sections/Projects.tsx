import ProjectCard from '../components/ProjectCard.tsx'
import { firstProjectLink, projectPath, projects } from '../data/projects.ts'
import { useLanguage } from '../hooks/useLanguage.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function Projects() {
    const language = useLanguage()
    const { heading, open, items } = useTexts().projects

    return (
        <section id="projects" className="projects pt-projects-top">
            <h2 className="px-gutter pb-[clamp(1.75rem,3vw,2.75rem)] text-center text-heading">
                <a href={firstProjectLink}>{heading}</a>
            </h2>
            {projects.map((project) => (
                <ProjectCard
                    key={project.id}
                    {...project}
                    {...items[project.id]}
                    href={projectPath(project.id, language)}
                    linkLabel={open}
                />
            ))}
        </section>
    )
}
