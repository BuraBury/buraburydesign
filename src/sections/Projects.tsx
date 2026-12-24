import cloudeaPhone from '../assets/cloudea-phone.webp'
import cloudeaTablet from '../assets/cloudea-tablet.webp'
import cloudea from '../assets/cloudea.webp'
import garnizenPhone from '../assets/garnizen-phone.webp'
import garnizenTablet from '../assets/garnizen-tablet.webp'
import garnizen from '../assets/garnizen.webp'
import ProjectCard from '../components/ProjectCard.tsx'
import { useTexts } from '../hooks/useTexts.ts'

export default function Projects() {
    const { projects } = useTexts()

    return (
        <section id="projects" className="projects pt-[clamp(3.5rem,6vw,5.5rem)]">
            <h2 className="px-gutter pb-[clamp(1.75rem,3vw,2.75rem)] text-heading">
                {projects.heading}
            </h2>
            <ProjectCard
                {...projects.cloudea}
                name="Cloudea Nail Studio"
                domain="cloudea-nails.com"
                images={{ phone: cloudeaPhone, tablet: cloudeaTablet, desktop: cloudea }}
                className="bg-[#d6cfc4] [--shade:rgb(226_219_208/85%),rgb(226_219_208/0%)]"
            />
            <ProjectCard
                {...projects.garnizen}
                name="Garnizen"
                domain="garnizen.com"
                images={{ phone: garnizenPhone, tablet: garnizenTablet, desktop: garnizen }}
                className="bg-[#3d1918] text-cream [--shade:rgb(34_13_12/92%),rgb(34_13_12/72%)_55%,rgb(34_13_12/0%)]"
            />
        </section>
    )
}
