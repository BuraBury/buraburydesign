import BurgerMenu from '../components/BurgerMenu.tsx'
import { wordmark } from '../data/links.ts'
import { useHomePath } from '../hooks/useHomePath.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function Navbar() {
    const { hero } = useTexts()
    const { homePath, isHome } = useHomePath()

    return (
        <header className="sticky top-0 z-10 flex h-navbar items-center justify-between gap-6 bg-cream px-gutter text-sm">
            {isHome ? (
                <a href="#top" className="flex min-h-11 items-center">
                    <span className="navbar-tagline">{hero.tagline}</span>
                </a>
            ) : (
                <a
                    href={homePath}
                    className="flex min-h-11 items-center font-wordmark text-(length:--navbar-wordmark)"
                >
                    {wordmark}
                </a>
            )}
            <BurgerMenu />
        </header>
    )
}
