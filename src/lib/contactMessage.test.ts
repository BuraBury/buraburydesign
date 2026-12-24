import { expect, it } from 'vitest'
import { findErrors, maxWords, parseContactMessage, toEmail } from './contactMessage.ts'

const filledIn = {
    name: 'Anna Nowak',
    email: 'anna@example.com',
    message: 'Hi,\nI need a logo.',
    topic: '',
}

function formData(changes: Partial<typeof filledIn> = {}, services: string[] = []) {
    const data = new FormData()
    for (const [name, value] of Object.entries({ ...filledIn, ...changes })) data.set(name, value)
    for (const service of services) data.append('service', service)
    return data
}

it('writes an email that can be answered directly', () => {
    const email = toEmail(parseContactMessage(formData({}, ['social', 'logo'])))

    expect(email.reply).toBe('anna@example.com')
    expect(email.subject).toBe('Message from the website: Anna Nowak')
    expect(email.text).toBe(
        [
            'Name: Anna Nowak',
            'Email: anna@example.com',
            'Needs: Logo design, Social media templates',
            '',
            'Hi,',
            'I need a logo.',
        ].join('\n'),
    )
})

it('ignores services that are not on offer', () => {
    expect(parseContactMessage(formData({}, ['cats'])).services).toEqual([])
})

it('leaves the services out of the email when none are chosen', () => {
    expect(toEmail(parseContactMessage(formData())).text).not.toContain('Needs')
})

it('keeps line breaks in the name out of the subject', () => {
    const { name } = parseContactMessage(formData({ name: 'Anna\r\nBcc: x@example.com' }))

    expect(name).toBe('Anna Bcc: x@example.com')
})

it.each([
    ['no name', { name: ' ' }, { name: 'missing' }],
    ['no message', { message: '' }, { message: 'missing' }],
    ['no email', { email: '' }, { email: 'missing' }],
    ['an email without a full domain', { email: 'anna@example' }, { email: 'invalid' }],
    ['an email with a comma after it', { email: 'anna@poczta.pl,' }, { email: 'invalid' }],
    ['a huge text without spaces', { message: 'a'.repeat(10_001) }, { message: 'tooLong' }],
    [
        'a message that is too long',
        { message: 'word '.repeat(maxWords + 1) },
        { message: 'tooLong' },
    ],
])('refuses %s', (_, changes, errors) => {
    expect(findErrors(formData(changes))).toEqual(errors)
    expect(() => parseContactMessage(formData(changes))).toThrow()
})

it('marks a message as spam when a bot fills in the hidden field', () => {
    expect(parseContactMessage(formData()).isSpam).toBe(false)
    expect(parseContactMessage(formData({ topic: 'https://example.com' })).isSpam).toBe(true)
})

it('accepts 500 words, however they are spaced', () => {
    expect(findErrors(formData({ message: 'word \r\n'.repeat(maxWords) }))).toEqual({})
})
