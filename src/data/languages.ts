export const languages = {
    en: { name: 'English', prefix: '', locale: 'en_GB' },
    pl: { name: 'Polski', prefix: '/pl', locale: 'pl_PL' },
} as const

export type Language = keyof typeof languages

export const languageCodes = Object.keys(languages) as Language[]

export const languageOf = (path: string): Language =>
    `${path}/`.startsWith(`${languages.pl.prefix}/`) ? 'pl' : 'en'
