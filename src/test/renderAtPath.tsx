import {
    createMemoryHistory,
    createRootRoute,
    createRouter,
    RouterProvider,
} from '@tanstack/react-router'
import { render } from '@testing-library/react'
import type { ReactNode } from 'react'

export function renderAtPath(path: string, Page: () => ReactNode) {
    const router = createRouter({
        routeTree: createRootRoute({
            component: Page,
            notFoundComponent: Page,
        }),
        history: createMemoryHistory({ initialEntries: [path] }),
    })
    render(<RouterProvider router={router} />)
}
