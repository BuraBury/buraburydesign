import { useLocation } from '@tanstack/react-router'
import BurgerMenu from '../components/BurgerMenu.tsx'
import LanguageSwitcher from '../components/LanguageSwitcher.tsx'
import SectionLinks from '../components/SectionLinks.tsx'
import { addressOf } from '../data/addresses.ts'
import { spacedWordmark, wordmark } from '../data/links.ts'
import { useLanguage } from '../hooks/useLanguage.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function Navbar() {
    const { hero, nav } = useTexts()
    const { pathname } = useLocation()
    const homeHref = addressOf('home', useLanguage())
    const isHome = pathname === homeHref

    return (
        <header
            data-over-hero={isHome || undefined}
            className="navbar sticky top-0 z-10 flex h-navbar items-center justify-between bg-cream wide-navbar:grid wide-navbar:grid-cols-[1fr_auto_1fr] px-gutter text-sm"
        >
            {isHome ? (
                <a href="#top" className="flex min-h-11 items-center justify-self-start">
                    <span className="navbar-tagline">{hero.tagline}</span>
                </a>
            ) : (
                <a
                    href={homeHref}
                    aria-label={wordmark}
                    className="-ml-[0.04em] flex min-h-11 items-center justify-self-start font-display font-black [font-kerning:none] text-(length:--navbar-wordmark)"
                >
                    {spacedWordmark}
                </a>
            )}
            <nav aria-label={nav.label} className="hidden gap-x-8 wide-navbar:flex">
                <SectionLinks className="flex min-h-11 items-center underline-offset-6 hover:underline" />
            </nav>
            <div className="-mr-1.5 hidden justify-self-end wide-navbar:block">
                <LanguageSwitcher />
            </div>
            <BurgerMenu />
        </header>
    )
}
