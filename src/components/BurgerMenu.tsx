import { useRef, useState } from 'react'
import { firstProjectLink } from '../data/projects.ts'
import { useHomePath } from '../hooks/useHomePath.ts'
import { useTexts } from '../hooks/useTexts.ts'
import LanguageSwitcher from './LanguageSwitcher.tsx'
import MenuButton from './MenuButton.tsx'

// Without this, a link would vanish on its first hover until the italic font arrives.
const loadItalic = (text: string) =>
    document.fonts.load('italic 1em "DM Mono"', text).catch(() => {})

export default function BurgerMenu() {
    const { nav } = useTexts()
    const { homePath, isHome } = useHomePath()
    const menu = useRef<HTMLDialogElement>(null)
    const [ignoresHover, setIgnoresHover] = useState(false)
    const links = {
        [firstProjectLink]: nav.projects,
        '#services': nav.services,
        '#about': nav.about,
        '#contact': nav.contact,
    }
    const open = () => {
        void loadItalic(Object.values(links).join(''))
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
                    {Object.entries(links).map(([href, label]) => (
                        <a
                            key={href}
                            href={isHome ? href : `${homePath}${href}`}
                            onClick={close}
                            className="liquid-link py-2 pr-[0.15em] hover:italic"
                        >
                            {label}
                        </a>
                    ))}
                </nav>
                <LanguageSwitcher />
            </dialog>
        </div>
    )
}
