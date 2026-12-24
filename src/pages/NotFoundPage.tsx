import { languages } from '../data/languages.ts'
import { useLanguage } from '../hooks/useLanguage.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function NotFoundPage() {
    const { notFound } = useTexts()
    const homePath = languages[useLanguage()].path

    return (
        <main className="grid min-h-svh place-content-center gap-6 p-gutter text-center">
            <h1 className="text-heading">{notFound.title}</h1>
            <a href={homePath} className="font-medium underline underline-offset-6">
                {notFound.back}
            </a>
        </main>
    )
}
