import { en } from '../data/en.ts'
import { serviceIds, type ServiceId } from '../data/services.ts'
import type { Texts } from '../data/texts.ts'

export const maxLengths = { name: 100, email: 254 }
export const maxWords = 500
// Stops a huge text without spaces, which counts as one word.
const maxCharacters = 10_000

type Field = 'name' | 'email' | 'message'

type Fields = Record<Field, string>

export type ContactMessage = Fields & { services: ServiceId[]; isSpam: boolean }

type ErrorTexts = Texts['contact']['errors']

export type FieldErrors = { [Name in Field]?: keyof ErrorTexts[Name] }

const emailPattern =
    /^[\w!#$%&'*+/=?^`{|}~-]+(\.[\w!#$%&'*+/=?^`{|}~-]+)*@([a-z\d]([a-z\d-]*[a-z\d])?\.)+[a-z\d]([a-z\d-]*[a-z\d])$/i

const oneLine = (value: string) => value.replace(/\s+/g, ' ')

const read = (data: FormData, field: string) => String(data.get(field) ?? '').trim()

export const isTooLong = (message: string) =>
    message.length > maxCharacters || message.split(/\s+/).filter(Boolean).length > maxWords

const readFields = (data: FormData): Fields => ({
    name: oneLine(read(data, 'name')),
    email: read(data, 'email'),
    message: read(data, 'message').replaceAll('\r\n', '\n'),
})

export function findErrors(data: FormData): FieldErrors {
    const { name, email, message } = readFields(data)

    return {
        ...(!name && { name: 'missing' }),
        ...(!emailPattern.test(email) && { email: email ? 'invalid' : 'missing' }),
        ...(!message && { message: 'missing' }),
        ...(isTooLong(message) && { message: 'tooLong' }),
    }
}

export function parseContactMessage(data: FormData): ContactMessage {
    if (!(data instanceof FormData)) throw new Error('Expected form data')

    const fields = readFields(data)
    if (fields.name.length > maxLengths.name || fields.email.length > maxLengths.email) {
        throw new Error('Field too long')
    }
    if (Object.keys(findErrors(data)).length > 0) throw new Error('Missing or invalid field')

    const chosen = data.getAll('service')
    return {
        ...fields,
        services: serviceIds.filter((id) => chosen.includes(id)),
        isSpam: read(data, 'topic') !== '',
    }
}

export function toEmail({ name, email, services, message, isSpam }: ContactMessage) {
    const needs = services.map((id) => en.services.items[id].name).join(', ')
    const details = [`Name: ${name}`, `Email: ${email}`, needs && `Needs: ${needs}`]

    return {
        reply: email,
        subject: `${isSpam ? '[Spam?] ' : ''}Message from the website: ${name}`,
        text: `${details.filter(Boolean).join('\n')}\n\n${message}`,
    }
}
