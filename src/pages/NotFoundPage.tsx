import { addressOf } from '../data/addresses.ts'
import { useLanguage } from '../hooks/useLanguage.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function NotFoundPage() {
    const { notFound } = useTexts()

    return (
        <main className="grid min-h-svh place-content-center gap-6 p-gutter text-center">
            <h1 className="headline text-heading">{notFound.title}</h1>
            <a
                href={addressOf('home', useLanguage())}
                className="font-normal underline underline-offset-6"
            >
                {notFound.back}
            </a>
        </main>
    )
}
