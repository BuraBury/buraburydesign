import { useLocation } from '@tanstack/react-router'
import { sectionLink, sections } from '../data/addresses.ts'
import { useTexts } from '../hooks/useTexts.ts'

type Props = { className: string; onClick?: () => void }

export default function SectionLinks({ className, onClick }: Props) {
    const { nav } = useTexts()
    const { pathname } = useLocation()

    return sections.map((section) => (
        <a
            key={section}
            href={sectionLink(section, pathname)}
            onClick={onClick}
            className={className}
        >
            {nav[section]}
        </a>
    ))
}
