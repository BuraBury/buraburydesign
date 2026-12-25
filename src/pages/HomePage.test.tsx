import { fireEvent, screen, within } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import { sendContactMessage } from '../lib/sendContactMessage.ts'
import { renderAtPath } from '../test/renderAtPath.tsx'
import HomePage from './HomePage.tsx'

vi.mock('../lib/sendContactMessage.ts', () => ({ sendContactMessage: vi.fn() }))

const send = vi.mocked(sendContactMessage)

beforeEach(() => {
    send.mockReset()
})

async function openPage(path: string) {
    renderAtPath(path, HomePage)
    await screen.findByRole('heading', { level: 1 })
}

const fill = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })

function fillInAndSend() {
    fill('Your name', 'Anna Nowak')
    fill('Email', 'anna@example.com')
    fireEvent.click(screen.getByLabelText('Logo design'))
    fill('Message', 'I need a logo')
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }))
}

it('sends the message and says thank you', async () => {
    send.mockResolvedValue(undefined)
    await openPage('/')
    fillInAndSend()

    expect(await screen.findByRole('heading', { name: 'Got your email!' })).toHaveFocus()
    expect(screen.getByRole('heading', { name: 'Thanks for reaching out' })).toBeVisible()
    expect(screen.queryByRole('heading', { name: 'Wanna collaborate?' })).toBeNull()
    const sent = send.mock.calls.map(([{ data }]) => Object.fromEntries(data))
    expect(sent).toEqual([
        {
            name: 'Anna Nowak',
            email: 'anna@example.com',
            service: 'logo',
            message: 'I need a logo',
            topic: '',
        },
    ])
})

it('keeps the message and shows the email address when sending fails', async () => {
    send.mockRejectedValue(new Error('offline'))
    await openPage('/')
    fillInAndSend()

    expect(await screen.findByRole('alert')).toHaveTextContent('paulina@example.com')
    expect(screen.getByLabelText('Message')).toHaveValue('I need a logo')
})

it('is in Polish at /pl, and says in Polish what is missing', async () => {
    await openPage('/pl')
    fireEvent.click(screen.getByRole('button', { name: 'Wyślij wiadomość' }))

    const name = screen.getByLabelText('Twoje imię')
    expect(name).toHaveFocus()
    expect(name).toHaveAccessibleDescription('Podaj swoje imię')
    expect(send).not.toHaveBeenCalled()

    fill('Twoje imię', 'Anna')
    expect(name).toBeValid()
})

it('says while writing that the message is too long', async () => {
    await openPage('/')
    const message = screen.getByLabelText('Message')

    fill('Message', 'word '.repeat(501))
    expect(message).toHaveAccessibleDescription(/500 words/)

    fill('Message', 'word '.repeat(500))
    expect(message).toBeValid()
})

it('leads every menu link to a place on the page', async () => {
    await openPage('/')
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))

    const links = within(within(screen.getByRole('dialog')).getByRole('navigation')).getAllByRole(
        'link',
    )
    const targets = links.map((link) => link.getAttribute('href')!)
    expect(targets).toEqual(['#cloudea', '#services', '#about', '#contact'])
    for (const target of targets) expect(document.querySelector(target)).not.toBeNull()
})

it.each([
    ['/', 'Website development', 'from 1500 PLN'],
    ['/pl', 'Strony internetowe', 'od 1500 PLN'],
])('shows at %s the starting price inside its service', async (path, service, price) => {
    await openPage(path)
    expect(screen.getByRole('heading', { name: service }).closest('details')).toHaveTextContent(
        price,
    )
})

it.each([
    ['/', 'Say hi!', 'Privacy', '/privacy'],
    ['/pl', 'Powiedz cześć!', 'Prywatność', '/pl/privacy'],
])(
    'leads at %s to the contact form, the email address and the privacy policy',
    async (path, invite, privacy, privacyPath) => {
        await openPage(path)
        const linkTo = (name: string) => screen.getByRole('link', { name }).getAttribute('href')

        expect(linkTo(invite)).toBe('#contact')
        expect(linkTo('paulina@example.com')).toBe('mailto:paulina@example.com')
        expect(linkTo(privacy)).toBe(privacyPath)
    },
)
