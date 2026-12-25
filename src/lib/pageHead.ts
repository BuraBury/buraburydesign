import { addressOf, type Place } from '../data/addresses.ts'
import { languageCodes, languages, type Language } from '../data/languages.ts'
import { siteName, siteUrl } from '../data/links.ts'
import { getProject, type ProjectId } from '../data/projects.ts'
import { texts } from '../data/texts.ts'
import { structuredData } from './structuredData.ts'

type Page = { place: Place; title: string; description: string }

export const homeHead = (language: Language) => ({
    ...pageHead(language, { ...texts[language].meta, place: 'home' }),
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(structuredData(language)) }],
})

export function privacyHead(language: Language) {
    const { title, description } = texts[language].privacy
    return pageHead(language, {
        place: 'privacy',
        title: `${title} | ${siteName}`,
        description,
    })
}

export const projectHead = (language: Language, id: ProjectId) =>
    pageHead(language, {
        place: id,
        title: `${getProject(id).name} | ${siteName}`,
        description: texts[language].projects.items[id].text.replaceAll('\n', ' '),
    })

function pageHead(language: Language, { place, title, description }: Page) {
    const { imageAlt } = texts[language].meta
    const addressIn = (code: Language) => new URL(addressOf(place, code), siteUrl).href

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
