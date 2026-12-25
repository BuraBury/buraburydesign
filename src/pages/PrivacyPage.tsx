import EmailLink from '../components/EmailLink.tsx'
import { useTexts } from '../hooks/useTexts.ts'
import Footer from '../sections/Footer.tsx'
import Navbar from '../sections/Navbar.tsx'

export default function PrivacyPage() {
    const { title, updated, controller, sections } = useTexts().privacy

    return (
        <>
            <Navbar />
            <main className="subpage mx-auto flex min-h-below-navbar max-w-[calc(42rem+2*var(--spacing-gutter))] flex-col px-gutter pt-4 pb-8">
                <h1 className="headline text-heading">{title}</h1>
                <p className="mt-4 text-sm">{updated}</p>
                <p className="mt-10">
                    {controller} <EmailLink className="break-words" />
                </p>
                {sections.map(({ heading, text }) => (
                    <section key={heading} className="mt-10">
                        <h2 className="text-service">{heading}</h2>
                        <p className="mt-3 whitespace-pre-line">{text}</p>
                    </section>
                ))}
                <div className="mt-auto pt-16">
                    <Footer />
                </div>
            </main>
        </>
    )
}
