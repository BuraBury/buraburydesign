import { fireEvent, screen } from '@testing-library/react'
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

const linkTo = (name: string | RegExp) => screen.getByRole('link', { name }).getAttribute('href')

it('links to the live site and the next project', async () => {
    await openCloudea('/projects/cloudea')

    expect(linkTo('cloudea-nails.com')).toBe('https://cloudea-nails.com')
    expect(linkTo(/Next project/)).toBe('/projects/garnizen')
})

it.each([
    ['/projects/cloudea', 'Tell me about your project', '/#contact'],
    ['/pl/projects/cloudea', 'Opowiedz o swoim projekcie', '/pl#contact'],
])('leads from %s to the contact form', async (path, invite, contact) => {
    await openCloudea(path)

    expect(linkTo(invite)).toBe(contact)
})

it('leads from the Polish page to the Polish home page and to the same project in English', async () => {
    await openCloudea('/pl/projects/cloudea')
    fireEvent.click(screen.getByRole('button', { name: 'Otwórz menu' }))

    expect(linkTo('Usługi')).toBe('/pl#services')
    expect(linkTo('en')).toBe('/projects/cloudea')
    expect(linkTo('pl')).toBe('/pl/projects/cloudea')
})
