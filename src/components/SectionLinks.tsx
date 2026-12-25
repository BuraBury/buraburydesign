import { useLocation } from '@tanstack/react-router'
import { useEffect } from 'react'
import { sectionLink, sections } from '../data/addresses.ts'
import { useTexts } from '../hooks/useTexts.ts'

// Without this, a link would vanish on its first hover until the italic font arrives.
const loadItalic = (text: string) =>
    document.fonts.load('italic 1em "DM Mono"', text).catch(() => {})

type Props = { className: string; onClick?: () => void }

export default function SectionLinks({ className, onClick }: Props) {
    const { nav } = useTexts()
    const { pathname } = useLocation()

    useEffect(() => {
        void loadItalic(sections.map((section) => nav[section]).join(''))
    }, [nav])

    return sections.map((section) => (
        <a
            key={section}
            href={sectionLink(section, pathname)}
            onClick={onClick}
            className={`hover:italic ${className}`}
        >
            {nav[section]}
        </a>
    ))
}
