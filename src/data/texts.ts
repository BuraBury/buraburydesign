import { en } from './en.ts'
import type { GarnizenGradient } from './garnizenGradients.ts'
import type { Language } from './languages.ts'
import { pl } from './pl.ts'
import type { GalleryId, ProjectId } from './projects.ts'
import type { ServiceId } from './services.ts'

type Project<Id extends ProjectId> = {
    status: string
    text: string
    imageAlt: string
    description: string
    scope: string[]
    gallery: Record<GalleryId<Id>, string>
}

export type Texts = {
    meta: { title: string; description: string; imageAlt: string }
    nav: {
        label: string
        open: string
        close: string
        language: string
        projects: string
        services: string
        about: string
        contact: string
    }
    hero: { tagline: string; lead: string; invite: string }
    projects: {
        heading: string
        open: string
        next: string
        contactPrompt: string
        pause: string
        play: string
        items: { [Id in ProjectId]: Project<Id> }
        gradients: {
            heading: string
            text: string
            items: Record<GarnizenGradient['id'], { name: string; colours: string }>
        }
    }
    services: {
        heading: string
        priceFrom: string
        items: Record<ServiceId, { name: string; text: string }>
    }
    about: {
        heading: string
        work: string
        life: string
        photoAlt: string
    }
    contact: {
        invite: string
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
    privacy: {
        link: string
        title: string
        description: string
        updated: string
        controller: string
        sections: { heading: string; text: string }[]
    }
    notFound: { title: string; back: string }
}

export const texts: Record<Language, Texts> = { en, pl }
