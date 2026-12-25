import { fireEvent, render, screen, within } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import BurgerMenu from './BurgerMenu.tsx'

vi.mock('@tanstack/react-router', () => ({ useLocation: () => ({ pathname: '/' }) }))

it('holds the links and languages, and closes once a section is picked', () => {
    render(<BurgerMenu />)
    expect(screen.queryByRole('link')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    const menu = within(screen.getByRole('dialog', { name: 'Menu' }))
    expect(menu.getByRole('link', { name: 'pl' })).toHaveAttribute('href', '/pl')

    fireEvent.click(menu.getByRole('link', { name: 'Services' }))
    expect(screen.queryByRole('dialog')).toBeNull()
})
