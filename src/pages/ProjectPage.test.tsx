import {
    createMemoryHistory,
    createRootRoute,
    createRouter,
    RouterProvider,
} from '@tanstack/react-router'
import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import ProjectPage from './ProjectPage.tsx'

beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
})

async function openCloudea(path: string) {
    const page = () => <ProjectPage id="cloudea" />
    const router = createRouter({
        routeTree: createRootRoute({ component: page, notFoundComponent: page }),
        history: createMemoryHistory({ initialEntries: [path] }),
    })
    render(<RouterProvider router={router as never} />)
    await screen.findByRole('heading', { level: 1, name: 'Cloudea Nail Studio' })
}

const linkTo = (name: string | RegExp) => screen.getByRole('link', { name }).getAttribute('href')

it('links to the live site and the next project', async () => {
    await openCloudea('/projects/cloudea')

    expect(linkTo('cloudea-nails.com')).toBe('https://cloudea-nails.com')
    expect(linkTo(/Next project/)).toBe('/projects/garnizen')
})

it('leads from the Polish page to the Polish home page and to the same project in English', async () => {
    await openCloudea('/pl/projects/cloudea')
    fireEvent.click(screen.getByRole('button', { name: 'Otwórz menu' }))

    expect(linkTo('Usługi')).toBe('/pl#services')
    expect(linkTo('en')).toBe('/projects/cloudea')
    expect(linkTo('pl')).toBe('/pl/projects/cloudea')
})
