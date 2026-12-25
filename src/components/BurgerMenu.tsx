import { useRef, useState } from 'react'
import { useTexts } from '../hooks/useTexts.ts'
import LanguageSwitcher from './LanguageSwitcher.tsx'
import MenuButton from './MenuButton.tsx'
import SectionLinks from './SectionLinks.tsx'

export default function BurgerMenu() {
    const { nav } = useTexts()
    const menu = useRef<HTMLDialogElement>(null)
    const [ignoresHover, setIgnoresHover] = useState(false)
    const open = () => {
        menu.current!.showModal()
        menu.current!.focus()
    }
    const close = () => menu.current!.close()

    return (
        <div
            className="burger-menu wide-navbar:absolute"
            data-ignores-hover={ignoresHover || undefined}
            onPointerEnter={() => setIgnoresHover(false)}
        >
            <div className="wide-navbar:hidden">
                <MenuButton label={nav.open} onClick={open} />
            </div>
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
                    <SectionLinks className="liquid-link py-2 pr-[0.15em]" onClick={close} />
                </nav>
                <LanguageSwitcher />
            </dialog>
        </div>
    )
}
