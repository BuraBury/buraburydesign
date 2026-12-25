import { pathInLanguage } from '../data/languages.ts'
import { privacyPath, wordmark } from '../data/links.ts'
import { useLanguage } from '../hooks/useLanguage.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function Footer() {
    const language = useLanguage()
    const { privacy } = useTexts()

    return (
        <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm">
            <span>{wordmark}</span>
            <a
                href={pathInLanguage(privacyPath, language)}
                className="py-1 underline underline-offset-4 hover:decoration-2"
            >
                {privacy.link}
            </a>
            <span lang="en">Made in Poland</span>
        </footer>
    )
}
