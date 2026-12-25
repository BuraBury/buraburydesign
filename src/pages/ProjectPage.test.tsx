import { fireEvent, screen, within } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import { renderAtPath } from '../test/renderAtPath.tsx'
import ProjectPage from './ProjectPage.tsx'

beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
})

async function openCloudea(path: string) {
    renderAtPath(path, () => <ProjectPage id="cloudea" />)
    await screen.findByRole('heading', { level: 1, name: 'Cloudea Nail Studio' })
}

const linkTo = (name: string | RegExp, area = within(document.body)) =>
    area.getByRole('link', { name }).getAttribute('href')

it('links to the live site and the next project', async () => {
    await openCloudea('/projects/cloudea')

    expect(linkTo('cloudea-nails.com')).toBe('https://cloudea-nails.com')
    expect(linkTo(/Next project/)).toBe('/projects/garnizen')
})

it.each([
    ['/projects/cloudea', 'Let’s talk', '/#contact'],
    ['/pl/projects/cloudea', 'Porozmawiajmy', '/pl#contact'],
])('leads from %s to the contact form', async (path, invite, contact) => {
    await openCloudea(path)

    expect(linkTo(invite)).toBe(contact)
})

it('leads from the Polish page to the Polish home page and to the same project in English', async () => {
    await openCloudea('/pl/projects/cloudea')
    fireEvent.click(screen.getByRole('button', { name: 'Otwórz menu' }))
    const menu = within(screen.getByRole('dialog'))

    expect(linkTo('Usługi', menu)).toBe('/pl#services')
    expect(linkTo('en', menu)).toBe('/projects/cloudea')
    expect(linkTo('pl', menu)).toBe('/pl/projects/cloudea')
})
