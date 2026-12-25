import { expect, it } from 'vitest'
import { addressOf, sectionLink, translatedAddress } from './addresses.ts'
import { languageOf } from './languages.ts'

it.each([
    ['home', '/', '/pl'],
    ['privacy', '/privacy', '/pl/privacy'],
    ['cloudea', '/projects/cloudea', '/pl/projects/cloudea'],
] as const)('gives the address of %s in both languages', (place, english, polish) => {
    expect(addressOf(place, 'en')).toBe(english)
    expect(addressOf(place, 'pl')).toBe(polish)
})

it.each([
    ['contact', '/', '#contact'],
    ['contact', '/pl', '#contact'],
    ['contact', '/privacy', '/#contact'],
    ['contact', '/pl/projects/cloudea', '/pl#contact'],
    ['projects', '/', '#cloudea'],
    ['projects', '/pl/privacy', '/pl#cloudea'],
] as const)('links to the %s section from %s', (section, currentPath, link) => {
    expect(sectionLink(section, currentPath)).toBe(link)
})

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
    ['/pl/', '/', '/pl'],
    ['/projects/cloudea', '/projects/cloudea', '/pl/projects/cloudea'],
    ['/pl/projects/cloudea', '/projects/cloudea', '/pl/projects/cloudea'],
])('finds %s in both languages', (path, english, polish) => {
    expect(translatedAddress(path, 'en')).toBe(english)
    expect(translatedAddress(path, 'pl')).toBe(polish)
})
