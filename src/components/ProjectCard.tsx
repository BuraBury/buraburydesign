import Arrow from './Arrow.tsx'

type Props = {
    id: string
    name: string
    href: string
    linkLabel: string
    status: string
    text: string
    images: { phone: string; tablet: string; desktop: string }
    imageAlt: string
    className: string
}

export default function ProjectCard(props: Props) {
    const { id, name, href, linkLabel, status, text, images, imageAlt, className } = props

    return (
        <article id={id} className={`relative h-below-navbar overflow-hidden ${className}`}>
            <picture>
                <source media="(max-width: 640px)" srcSet={images.phone} />
                <source media="(max-width: 1279px)" srcSet={images.tablet} />
                <img
                    src={images.desktop}
                    alt={imageAlt}
                    loading="lazy"
                    className="project-image absolute object-cover"
                />
            </picture>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_max(46vw,35rem)_23.75rem_at_0%_100%,var(--shade))]" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 px-gutter pb-[clamp(1.5rem,3.4vw,3rem)]">
                <span className="text-sm">{status}</span>
                <h3 className="text-project">{name}</h3>
                <p className="project-text whitespace-pre-line max-sm:text-sm">{text}</p>
                <a
                    href={href}
                    aria-label={`${linkLabel}: ${name}`}
                    className="group mt-2.5 flex min-h-12 w-70 max-w-full items-center justify-between border-t font-medium"
                >
                    {linkLabel}
                    <Arrow />
                </a>
            </div>
        </article>
    )
}
