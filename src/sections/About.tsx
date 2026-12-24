import emblem from '../assets/emblem.svg'
import paulinaSmall from '../assets/paulina-small.webp'
import paulina from '../assets/paulina.webp'
import { github, instagram } from '../data/links.ts'
import { useTexts } from '../hooks/useTexts.ts'

const linkStyle =
    'flex min-h-11 items-center font-medium underline underline-offset-6 hover:decoration-2'

export default function About() {
    const { about } = useTexts()

    return (
        <section className="flex flex-wrap items-start">
            <img
                src={paulina}
                srcSet={`${paulinaSmall} 800w, ${paulina} 1500w`}
                sizes="(max-width: 880px) 100vw, 46vw"
                alt={about.photoAlt}
                width={1500}
                height={2000}
                loading="lazy"
                className="min-w-0 flex-[1_1_27.5rem]"
            />
            <div className="flex min-w-0 flex-[1.17_1_27.5rem] flex-col gap-7 self-stretch pt-[clamp(3rem,9vw,8.5rem)] pr-gutter pb-gutter pl-[clamp(1.25rem,5.1vw,5.5rem)]">
                <h2 className="-mt-[0.14em] text-heading">{about.heading}</h2>
                <p className="max-w-130 text-intro leading-[1.55]">{about.work}</p>
                <p className="max-w-130 text-intro leading-[1.55]">{about.life}</p>
                <div className="flex flex-wrap gap-x-8 gap-y-1">
                    <a href={instagram} className={linkStyle}>
                        {about.instagram}
                    </a>
                    <a href={github} className={linkStyle}>
                        {about.github}
                    </a>
                </div>
                <div className="mt-auto flex size-[clamp(7rem,12vw,10rem)] items-center justify-center self-end rounded-full bg-orange">
                    <img src={emblem} alt="" className="w-3/5" />
                </div>
            </div>
        </section>
    )
}
