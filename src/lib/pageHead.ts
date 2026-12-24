import { languageCodes, languages, type Language } from '../data/languages.ts'
import { siteUrl } from '../data/links.ts'
import { texts } from '../data/texts.ts'

const addressIn = (language: Language) => new URL(languages[language].path, siteUrl).href

export function pageHead(language: Language) {
    const { title, description, imageAlt } = texts[language].meta

    return {
        meta: [
            { title },
            { name: 'description', content: description },
            { property: 'og:title', content: title },
            { property: 'og:description', content: description },
            { property: 'og:url', content: addressIn(language) },
            { property: 'og:locale', content: languages[language].locale },
            { property: 'og:image:alt', content: imageAlt },
        ],
        links: [
            { rel: 'canonical', href: addressIn(language) },
            ...languageCodes.map((code) => ({
                rel: 'alternate',
                hrefLang: code,
                href: addressIn(code),
            })),
            { rel: 'alternate', hrefLang: 'x-default', href: addressIn('en') },
        ],
    }
}
