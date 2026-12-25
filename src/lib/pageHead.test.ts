import { expect, it } from 'vitest'
import { homeHead, privacyHead, projectHead } from './pageHead.ts'

const home = { en: 'https://bura-bury.dev/', pl: 'https://bura-bury.dev/pl' }
const cloudea = {
    en: 'https://bura-bury.dev/projects/cloudea',
    pl: 'https://bura-bury.dev/pl/projects/cloudea',
}
const privacy = {
    en: 'https://bura-bury.dev/privacy',
    pl: 'https://bura-bury.dev/pl/privacy',
}

const pages = [
    {
        page: 'the English home page',
        head: homeHead('en'),
        url: home.en,
        translations: home,
        title: 'BuraBury design | Brand and web design for the beauty industry',
    },
    {
        page: 'the Polish home page',
        head: homeHead('pl'),
        url: home.pl,
        translations: home,
        title: 'BuraBury design | Branding i strony dla branży beauty',
    },
    {
        page: 'an English project page',
        head: projectHead('en', 'cloudea'),
        url: cloudea.en,
        translations: cloudea,
        title: 'Cloudea Nail Studio | BuraBury design',
    },
    {
        page: 'a Polish project page',
        head: projectHead('pl', 'cloudea'),
        url: cloudea.pl,
        translations: cloudea,
        title: 'Cloudea Nail Studio | BuraBury design',
    },
    {
        page: 'the English privacy policy',
        head: privacyHead('en'),
        url: privacy.en,
        translations: privacy,
        title: 'Privacy policy | BuraBury design',
    },
    {
        page: 'the Polish privacy policy',
        head: privacyHead('pl'),
        url: privacy.pl,
        translations: privacy,
        title: 'Polityka prywatności | BuraBury design',
    },
]

it.each(pages)('gives $page its own address', ({ head, url }) => {
    expect(head.links).toContainEqual({ rel: 'canonical', href: url })
    expect(head.meta).toContainEqual({ property: 'og:url', content: url })
})

it.each(pages)('links $page to both languages, English by default', ({ head, translations }) => {
    expect(head.links.filter(({ rel }) => rel === 'alternate')).toEqual([
        { rel: 'alternate', hrefLang: 'en', href: translations.en },
        { rel: 'alternate', hrefLang: 'pl', href: translations.pl },
        { rel: 'alternate', hrefLang: 'x-default', href: translations.en },
    ])
})

it.each(pages)('titles $page', ({ head, title }) => {
    expect(head.meta).toContainEqual({ title })
    expect(head.meta).toContainEqual({ property: 'og:title', content: title })
})

it.each(pages)('describes $page in a single line', ({ head }) => {
    expect(head.meta).toContainEqual({
        name: 'description',
        content: expect.stringMatching(/^[^\r\n]+$/),
    })
})
