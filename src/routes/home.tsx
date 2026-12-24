import { createFileRoute } from '@tanstack/react-router'
import { pageHead } from '../lib/pageHead.ts'
import HomePage from '../pages/HomePage.tsx'

export const Route = createFileRoute('/')({
    head: () => pageHead('en'),
    component: HomePage,
})
