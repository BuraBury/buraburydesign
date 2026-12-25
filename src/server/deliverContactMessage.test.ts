import { env } from 'cloudflare:workers'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { WorkerMailer } from 'worker-mailer'
import { deliverContactMessage } from './deliverContactMessage.ts'

vi.mock('worker-mailer', () => ({ LogLevel: {}, WorkerMailer: { connect: vi.fn() } }))

const connect = vi.mocked(WorkerMailer.connect)
const limit = vi.mocked(env.CONTACT_RATE_LIMIT.limit)
const mailer = { send: vi.fn(), close: vi.fn() }

const message = {
    name: 'Anna Nowak',
    email: 'anna@example.com',
    message: 'Hi',
    services: [],
    isSpam: false,
}

beforeEach(() => {
    vi.resetAllMocks()
    limit.mockResolvedValue({ success: true })
    connect.mockResolvedValue(mailer as unknown as WorkerMailer)
})

afterEach(() => {
    vi.restoreAllMocks()
})

it('sends the message to the inbox, ready to be answered', async () => {
    await deliverContactMessage(message, '192.0.2.1')

    expect(limit).toHaveBeenCalledWith({ key: '192.0.2.1' })
    expect(mailer.send).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({
            from: { name: 'BuraBury design', email: 'paulina@example.com' },
            to: 'paulina@example.com',
            reply: 'anna@example.com',
            subject: 'Message from the website: Anna Nowak',
        }),
    )
    expect(mailer.close).toHaveBeenCalledOnce()
})

it('still delivers a suspected spam message, marked in the subject', async () => {
    await deliverContactMessage({ ...message, isSpam: true }, '192.0.2.1')

    expect(mailer.send).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({ subject: expect.stringMatching(/^\[Spam\?\] /) }),
    )
})

it('sends nothing once a visitor is over the limit', async () => {
    limit.mockResolvedValue({ success: false })

    await expect(deliverContactMessage(message, '192.0.2.1')).rejects.toThrow('Too many messages')
    expect(connect).not.toHaveBeenCalled()
})

it('logs why an email was not sent, without any address', async () => {
    const log = vi.spyOn(console, 'error').mockReturnValue()
    mailer.send.mockRejectedValue(new Error('Bad address: anna@example.com'))

    await expect(deliverContactMessage(message, '192.0.2.1')).rejects.toThrow('Email not sent')
    expect(log).toHaveBeenCalledExactlyOnceWith(
        'Contact email not sent:',
        'Error: Bad address: [address]',
    )
    expect(mailer.close).toHaveBeenCalledOnce()
})
