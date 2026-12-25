import { languageCodes, languages, pathInLanguage, type Language } from '../data/languages.ts'
import { siteName, siteUrl } from '../data/links.ts'
import { findProject, projectPath, type ProjectId } from '../data/projects.ts'
import { texts } from '../data/texts.ts'

type Page = { path: string; title: string; description: string }

export const homeHead = (language: Language) =>
    pageHead(language, { ...texts[language].meta, path: '/' })

export const projectHead = (language: Language, id: ProjectId) =>
    pageHead(language, {
        path: projectPath(id, 'en'),
        title: `${findProject(id)!.name} | ${siteName}`,
        description: texts[language].projects.items[id].text.replaceAll('\n', ' '),
    })

function pageHead(language: Language, { path, title, description }: Page) {
    const { imageAlt } = texts[language].meta
    const addressIn = (code: Language) => new URL(pathInLanguage(path, code), siteUrl).href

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
