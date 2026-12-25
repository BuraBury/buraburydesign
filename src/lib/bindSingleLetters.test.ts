import { expect, it } from 'vitest'
import { bindSingleLetters } from './bindSingleLetters.ts'

it.each([
    ['in one place. A nail studio', 'in one place. A\u00a0nail studio'],
    ['kosmetyki i w internecie', 'kosmetyki i\u00a0w\u00a0internecie'],
    ['O mnie', 'O\u00a0mnie'],
    ['mów do mnie', 'mów do mnie'],
])('keeps the single letters in "%s" with the next word', (text, bound) => {
    expect(bindSingleLetters(text)).toBe(bound)
})

it('reaches the texts inside lists and objects', () => {
    expect(bindSingleLetters({ sections: [{ text: 'a logo' }] })).toEqual({
        sections: [{ text: 'a\u00a0logo' }],
    })
})
