import BurgerMenu from '../components/BurgerMenu.tsx'
import { useTexts } from '../hooks/useTexts.ts'

export default function Navbar() {
    const { hero } = useTexts()

    return (
        <header className="sticky top-0 z-10 flex h-navbar items-center justify-between gap-6 bg-cream px-gutter text-sm">
            <span>{hero.tagline}</span>
            <BurgerMenu />
        </header>
    )
}
