import { email, github, siteName } from '../data/links.ts'
import { useTexts } from '../hooks/useTexts.ts'

const linkStyle = 'flex min-h-11 items-center underline underline-offset-5 hover:decoration-2'

export default function Footer() {
    const { footer } = useTexts()

    return (
        <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm">
            <span>{siteName}</span>
            <a href={`mailto:${email}`} className={linkStyle}>
                {footer.mail}
            </a>
            <a href={github} className={linkStyle}>
                GitHub
            </a>
            <span>{footer.madeIn}</span>
        </footer>
    )
}
