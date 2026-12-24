import { en } from './en.ts'
import type { Language } from './languages.ts'
import { pl } from './pl.ts'
import type { ServiceId } from './services.ts'

type Project = { status: string; text: string; imageAlt: string }

export type Texts = {
    meta: { title: string; description: string; imageAlt: string }
    nav: {
        label: string
        open: string
        close: string
        language: string
        projects: string
        services: string
        contact: string
    }
    hero: { tagline: string; lead: string }
    projects: { heading: string; cloudea: Project; garnizen: Project }
    services: { heading: string; items: Record<ServiceId, { name: string; text: string }> }
    about: {
        heading: string
        work: string
        life: string
        photoAlt: string
        instagram: string
        github: string
    }
    contact: {
        heading: string
        lead: string
        fields: { name: string; email: string; services: string; message: string }
        errors: {
            name: { missing: string }
            email: { missing: string; invalid: string }
            message: { missing: string; tooLong: string }
        }
        send: string
        sending: string
        failed: string
        sent: { title: string; heading: string; text: string }
    }
    footer: { mail: string; madeIn: string }
    notFound: { title: string; back: string }
}

export const texts: Record<Language, Texts> = { en, pl }
