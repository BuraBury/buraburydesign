import { expect, it } from 'vitest'
import { languageOf, pathInLanguage } from './languages.ts'

it.each([
    ['/pl', 'pl'],
    ['/pl/missing', 'pl'],
    ['/', 'en'],
    ['/plum', 'en'],
])('reads the language of %s', (path, language) => {
    expect(languageOf(path)).toBe(language)
})

it.each([
    ['/', '/', '/pl'],
    ['/pl', '/', '/pl'],
    ['/projects/cloudea', '/projects/cloudea', '/pl/projects/cloudea'],
    ['/pl/projects/cloudea', '/projects/cloudea', '/pl/projects/cloudea'],
])('finds %s in both languages', (path, english, polish) => {
    expect(pathInLanguage(path, 'en')).toBe(english)
    expect(pathInLanguage(path, 'pl')).toBe(polish)
})
