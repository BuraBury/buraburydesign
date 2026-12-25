import { useLocation } from '@tanstack/react-router'
import BurgerMenu from '../components/BurgerMenu.tsx'
import { addressOf } from '../data/addresses.ts'
import { wordmark } from '../data/links.ts'
import { useLanguage } from '../hooks/useLanguage.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function Navbar() {
    const { hero } = useTexts()
    const { pathname } = useLocation()
    const homeHref = addressOf('home', useLanguage())

    return (
        <header className="sticky top-0 z-10 flex h-navbar items-center justify-between gap-6 bg-cream px-gutter text-sm">
            {pathname === homeHref ? (
                <a href="#top" className="flex min-h-11 items-center">
                    <span className="navbar-tagline">{hero.tagline}</span>
                </a>
            ) : (
                <a
                    href={homeHref}
                    className="flex min-h-11 items-center font-wordmark text-(length:--navbar-wordmark)"
                >
                    {wordmark}
                </a>
            )}
            <BurgerMenu />
        </header>
    )
}
