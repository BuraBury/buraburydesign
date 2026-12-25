import { createFileRoute } from '@tanstack/react-router'
import { homeHead } from '../lib/pageHead.ts'
import HomePage from '../pages/HomePage.tsx'

export const Route = createFileRoute('/')({
    head: () => homeHead('en'),
    component: HomePage,
})
