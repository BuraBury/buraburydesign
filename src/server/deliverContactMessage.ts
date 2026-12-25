import { env } from 'cloudflare:workers'
import { LogLevel, WorkerMailer } from 'worker-mailer'
import { siteName } from '../data/links.ts'
import { toEmail, type ContactMessage } from '../lib/contactMessage.ts'
import { networkOf } from './networkOf.ts'

const timeoutMs = 10_000

const withoutAddresses = (text: string) => text.replace(/[^\s<>]+@[^\s<>]+/g, '[address]')

export async function deliverContactMessage(message: ContactMessage, visitorIp: string) {
    const { success } = await env.CONTACT_RATE_LIMIT.limit({ key: networkOf(visitorIp) })
    if (!success) throw new Error('Too many messages')

    try {
        await sendToInbox(message)
    } catch (error) {
        console.error('Contact email not sent:', withoutAddresses(String(error)))
        // The visitor's browser receives this error, so it carries no details.
        throw new Error('Email not sent')
    }
}

async function sendToInbox(message: ContactMessage) {
    const { GMAIL_ADDRESS: address, GMAIL_APP_PASSWORD: password } = env
    if (!address || !password) throw new Error('GMAIL_ADDRESS or GMAIL_APP_PASSWORD is not set')

    const mailer = await WorkerMailer.connect({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        credentials: { username: address, password },
        authType: 'plain',
        socketTimeoutMs: timeoutMs,
        responseTimeoutMs: timeoutMs,
        logLevel: LogLevel.NONE,
    })
    try {
        await mailer.send({
            from: { name: siteName, email: address },
            to: address,
            ...toEmail(message),
        })
    } finally {
        await mailer.close()
    }
}
