import emblem from '../assets/emblem.svg'
import paulinaMedium from '../assets/paulina-medium.webp'
import paulinaSmall from '../assets/paulina-small.webp'
import paulina from '../assets/paulina.webp'
import { github, instagram } from '../data/links.ts'
import { useTexts } from '../hooks/useTexts.ts'

const linkStyle =
    'flex min-h-11 items-center font-medium underline underline-offset-6 hover:decoration-2'

export default function About() {
    const { about } = useTexts()

    return (
        <section id="about" className="about">
            <div className="about-text">
                <h2>{about.heading}</h2>
                <p>{about.work}</p>
                <p>{about.life}</p>
                <div className="flex flex-1 items-start justify-between gap-x-6">
                    <div className="flex gap-x-8">
                        <a href={instagram} className={linkStyle}>
                            Instagram
                        </a>
                        <a href={github} className={linkStyle}>
                            GitHub
                        </a>
                    </div>
                    <div className="about-emblem group flex flex-none items-center justify-center self-end rounded-full bg-orange transition-colors hover:bg-violet">
                        <img
                            src={emblem}
                            alt=""
                            className="w-3/5 transition-[filter] group-hover:brightness-0"
                        />
                    </div>
                </div>
            </div>
            <img
                src={paulina}
                srcSet={`${paulinaSmall} 800w, ${paulinaMedium} 1100w, ${paulina} 1500w`}
                sizes="(orientation: portrait) 100vw, 75vh"
                alt={about.photoAlt}
                width={1500}
                height={2000}
                loading="lazy"
                className="about-photo"
            />
        </section>
    )
}
