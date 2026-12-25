import { createFileRoute } from '@tanstack/react-router'
import { privacyHead } from '../lib/pageHead.ts'
import PrivacyPage from '../pages/PrivacyPage.tsx'

export const Route = createFileRoute('/pl/privacy')({
    head: () => privacyHead('pl'),
    component: PrivacyPage,
})
