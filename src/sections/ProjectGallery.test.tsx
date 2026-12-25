import { screen } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import { addressOf } from '../data/addresses.ts'
import type { Language } from '../data/languages.ts'
import { galleries, type ProjectId } from '../data/projects.ts'
import { texts } from '../data/texts.ts'
import { bindSingleLetters } from '../lib/bindSingleLetters.ts'
import { renderAtPath } from '../test/renderAtPath.tsx'
import ProjectGallery from './ProjectGallery.tsx'

beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
})

async function openGallery(id: ProjectId, language: Language) {
    renderAtPath(addressOf(id, language), () => (
        <main>
            <ProjectGallery id={id} />
        </main>
    ))
    return screen.findByRole('main')
}

it.each<[ProjectId, Language]>([
    ['cloudea', 'en'],
    ['cloudea', 'pl'],
    ['garnizen', 'en'],
    ['garnizen', 'pl'],
])('shows every %s item in order, labelled in "%s"', async (id, language) => {
    const gallery = await openGallery(id, language)
    const { play, items } = bindSingleLetters(texts[language].projects)
    const labels: Record<string, string> = items[id].gallery

    const expected = galleries[id].map((item) =>
        item.isVideo
            ? screen.getByRole('button', { name: `${play}: ${labels[item.id]}` })
            : screen.getByRole('img', { name: labels[item.id] }),
    )

    expect([...gallery.querySelectorAll('img, button')]).toEqual(expected)
})

it.each<ProjectId>(['cloudea', 'garnizen'])(
    'loads only the first %s image eagerly and with high priority',
    async (id) => {
        await openGallery(id, 'en')
        const [first, ...later] = screen.getAllByRole('img')

        expect(first).toHaveAttribute('loading', 'eager')
        expect(first).toHaveAttribute('fetchpriority', 'high')
        expect(later).not.toHaveLength(0)
        later.forEach((image) => {
            expect(image).toHaveAttribute('loading', 'lazy')
            expect(image).not.toHaveAttribute('fetchpriority', 'high')
        })
    },
)
