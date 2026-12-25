import paulinaMedium from '../assets/paulina-medium.webp'
import paulinaSmall from '../assets/paulina-small.webp'
import paulina from '../assets/paulina.webp'
import WobblingEmblem from '../components/WobblingEmblem.tsx'
import { github, instagram } from '../data/links.ts'
import { useTexts } from '../hooks/useTexts.ts'

const linkStyle =
    'flex min-h-11 items-center font-normal underline underline-offset-6 hover:decoration-2'

export default function About() {
    const { about } = useTexts()

    return (
        <section id="about" className="about">
            <img
                src={paulina}
                srcSet={`${paulinaSmall} 800w, ${paulinaMedium} 1100w, ${paulina} 1500w`}
                sizes="31vh"
                alt={about.photoAlt}
                width={1500}
                height={2000}
                loading="lazy"
                className="about-photo"
            />
            <h2 className="about-heading headline">{about.heading}</h2>
            <div className="about-text">
                <p>{about.work}</p>
                <p>{about.life}</p>
            </div>
            <div className="flex gap-x-8">
                <a href={instagram} className={linkStyle}>
                    Instagram
                </a>
                <a href={github} className={linkStyle}>
                    GitHub
                </a>
            </div>
            <WobblingEmblem />
        </section>
    )
}
