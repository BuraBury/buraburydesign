import { useLocation } from '@tanstack/react-router'
import { useRef, useState } from 'react'
import { sectionLink } from '../data/addresses.ts'
import { useTexts } from '../hooks/useTexts.ts'
import LanguageSwitcher from './LanguageSwitcher.tsx'
import MenuButton from './MenuButton.tsx'

const sections = ['projects', 'services', 'about', 'contact'] as const

// Without this, a link would vanish on its first hover until the italic font arrives.
const loadItalic = (text: string) =>
    document.fonts.load('italic 1em "DM Mono"', text).catch(() => {})

export default function BurgerMenu() {
    const { nav } = useTexts()
    const { pathname } = useLocation()
    const menu = useRef<HTMLDialogElement>(null)
    const [ignoresHover, setIgnoresHover] = useState(false)
    const open = () => {
        void loadItalic(sections.map((section) => nav[section]).join(''))
        menu.current!.showModal()
        menu.current!.focus()
    }
    const close = () => menu.current!.close()

    return (
        <div
            className="burger-menu"
            data-ignores-hover={ignoresHover || undefined}
            onPointerEnter={() => setIgnoresHover(false)}
        >
            <MenuButton label={nav.open} onClick={open} />
            <dialog
                ref={menu}
                aria-label={nav.label}
                tabIndex={-1}
                onClose={() => setIgnoresHover(true)}
                className="fixed inset-0 size-full max-h-none max-w-none flex-col overflow-y-auto bg-cream px-gutter pb-8 text-ink opacity-(--menu-open) outline-none backdrop:bg-transparent not-open:pointer-events-none open:flex"
            >
                <div className="flex h-navbar flex-none items-center justify-end">
                    <MenuButton label={nav.close} onClick={close} />
                </div>
                <nav className="my-auto flex flex-col items-start py-8 text-menu leading-tight tracking-[-0.04em]">
                    {sections.map((section) => (
                        <a
                            key={section}
                            href={sectionLink(section, pathname)}
                            onClick={close}
                            className="liquid-link py-2 pr-[0.15em] hover:italic"
                        >
                            {nav[section]}
                        </a>
                    ))}
                </nav>
                <LanguageSwitcher />
            </dialog>
        </div>
    )
}
