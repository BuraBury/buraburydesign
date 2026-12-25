import { languageOf, languages, type Language } from './languages.ts'
import { projects, type ProjectId } from './projects.ts'

export type Place = 'home' | 'privacy' | ProjectId
export const sections = ['projects', 'services', 'about', 'contact'] as const
type Section = (typeof sections)[number]

export const addressOf = (place: Place, language: Language) =>
    withPrefix(unprefixedPath(place), language)

export function translatedAddress(path: string, language: Language) {
    const { prefix } = languages[languageOf(path)]
    return withPrefix(path.slice(prefix.length), language)
}

export function sectionLink(section: Section, currentPath: string) {
    const home = addressOf('home', languageOf(currentPath))
    const anchor = `#${section === 'projects' ? projects[0].id : section}`
    return currentPath === home ? anchor : `${home}${anchor}`
}

function unprefixedPath(place: Place) {
    if (place === 'home') return '/'
    if (place === 'privacy') return '/privacy'
    return `/projects/${place}`
}

const withPrefix = (path: string, language: Language) =>
    `${languages[language].prefix}${path === '/' ? '' : path}` || '/'
