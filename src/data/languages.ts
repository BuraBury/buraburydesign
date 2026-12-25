export const languages = {
    en: { name: 'English', path: '/', locale: 'en_GB' },
    pl: { name: 'Polski', path: '/pl', locale: 'pl_PL' },
} as const

export type Language = keyof typeof languages

export const languageCodes = Object.keys(languages) as Language[]

export const pathInLanguage = (path: string, language: Language) => {
    const page = path.replace(/^\/pl(?=\/|$)/, '').replace(/^\/$/, '')
    return `${languages[language].path}${page}`.replace('//', '/')
}

export const languageOf = (path: string): Language => (/^\/pl(\/|$)/.test(path) ? 'pl' : 'en')
