import ButtonLink from '../components/ButtonLink.tsx'
import { useHomePath } from '../hooks/useHomePath.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function ContactPrompt() {
    const { contact, projects } = useTexts()
    const { homePath } = useHomePath()

    return (
        <section className="flex flex-wrap items-center justify-between gap-x-8 gap-y-6 border-b py-10">
            <div>
                <h2 className="text-project">{projects.contactPrompt}</h2>
                <p className="mt-3">{contact.lead}</p>
            </div>
            <ButtonLink href={`${homePath}#contact`} className="hover:bg-cream! hover:text-ink!">
                {contact.invite}
            </ButtonLink>
        </section>
    )
}
