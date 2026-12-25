import { useLocation } from '@tanstack/react-router'
import ButtonLink from '../components/ButtonLink.tsx'
import { sectionLink } from '../data/addresses.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function ContactPrompt() {
    const { contact, projects } = useTexts()
    const { pathname } = useLocation()

    return (
        <section className="flex flex-wrap items-center justify-between gap-x-8 gap-y-6 border-b py-10">
            <div>
                <h2 className="headline text-project">{projects.contactPrompt}</h2>
                <p className="mt-3">{contact.lead}</p>
            </div>
            <ButtonLink
                href={sectionLink('contact', pathname)}
                className="hover:bg-cream! hover:text-ink!"
            >
                {contact.invite}
            </ButtonLink>
        </section>
    )
}
