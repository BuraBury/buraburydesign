import { useLocation } from '@tanstack/react-router'
import { translatedAddress } from '../data/addresses.ts'
import { languageCodes, languages } from '../data/languages.ts'
import { useLanguage } from '../hooks/useLanguage.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function LanguageSwitcher() {
    const current = useLanguage()
    const { nav } = useTexts()
    const { pathname } = useLocation()

    return (
        <div role="group" aria-label={nav.language} className="-ml-1.5 flex">
            {languageCodes.map((code) => (
                <a
                    key={code}
                    href={translatedAddress(pathname, code)}
                    lang={code}
                    hrefLang={code}
                    title={languages[code].name}
                    aria-current={code === current ? 'page' : undefined}
                    className="flex min-h-11 min-w-8 items-center justify-center uppercase underline-offset-6 aria-[current=page]:underline"
                >
                    {code}
                </a>
            ))}
        </div>
    )
}
