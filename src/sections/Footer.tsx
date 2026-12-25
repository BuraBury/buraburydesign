import { useLocation } from '@tanstack/react-router'
import { addressOf } from '../data/addresses.ts'
import { wordmark } from '../data/links.ts'
import { useLanguage } from '../hooks/useLanguage.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function Footer() {
    const { privacy } = useTexts()
    const { pathname } = useLocation()
    const privacyHref = addressOf('privacy', useLanguage())

    return (
        <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm">
            <span>{wordmark}</span>
            <a
                href={privacyHref}
                aria-current={pathname === privacyHref ? 'page' : undefined}
                className="py-1 underline underline-offset-4 hover:decoration-2"
            >
                {privacy.link}
            </a>
            <span lang="en">Made in Poland</span>
        </footer>
    )
}
