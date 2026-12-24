import { expect, it } from 'vitest'
import { languageOf } from './languages.ts'

it.each([
    ['/pl', 'pl'],
    ['/pl/missing', 'pl'],
    ['/', 'en'],
    ['/plum', 'en'],
])('reads the language of %s', (path, language) => {
    expect(languageOf(path)).toBe(language)
})
