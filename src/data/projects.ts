import cloudeaPhone from '../assets/cloudea-phone.webp'
import cloudeaTablet from '../assets/cloudea-tablet.webp'
import cloudea from '../assets/cloudea.webp'
import garnizenPhone from '../assets/garnizen-phone.webp'
import garnizenTablet from '../assets/garnizen-tablet.webp'
import garnizen from '../assets/garnizen.webp'
import cloudeaColours from '../assets/projects/cloudea-colours.webp'
import cloudeaLogo from '../assets/projects/cloudea-logo.webp'
import cloudeaPhones from '../assets/projects/cloudea-phones.webp'
import cloudeaPosts from '../assets/projects/cloudea-posts.webp'
import cloudeaTypefaces from '../assets/projects/cloudea-typefaces.webp'
import cloudeaWebsite from '../assets/projects/cloudea-website.mp4'
import garnizenHero from '../assets/projects/garnizen-hero.webp'
import garnizenPrices from '../assets/projects/garnizen-prices.webp'
import garnizenTreatments from '../assets/projects/garnizen-treatments.mp4'
import garnizenTransition from '../assets/projects/garnizen-transition.mp4'
import { pathInLanguage, type Language } from './languages.ts'

type ProjectDetails = {
    id: string
    name: string
    domain: string
    images: { phone: string; tablet: string; desktop: string }
    className: string
}

export type GalleryItem<Id extends string = string> = {
    id: Id
    src: string
    shape?: 'tall' | 'wide' | 'banner' | 'strip'
    isVideo?: boolean
    isOnRight?: boolean
}

export const projects = [
    {
        id: 'cloudea',
        name: 'Cloudea Nail Studio',
        domain: 'cloudea-nails.com',
        images: { phone: cloudeaPhone, tablet: cloudeaTablet, desktop: cloudea },
        className: 'bg-[#d6cfc4] [--shade:rgb(226_219_208/85%),rgb(226_219_208/0%)]',
    },
    {
        id: 'garnizen',
        name: 'Garnizen',
        domain: 'garnizen.com',
        images: { phone: garnizenPhone, tablet: garnizenTablet, desktop: garnizen },
        className:
            'bg-[#3d1918] text-cream [--shade:rgb(34_13_12/92%),rgb(34_13_12/72%)_55%,rgb(34_13_12/0%)]',
    },
] as const satisfies readonly ProjectDetails[]

export type ProjectId = (typeof projects)[number]['id']

const galleryItems = {
    cloudea: [
        { id: 'emblem', src: cloudea, shape: 'wide' },
        { id: 'logo', src: cloudeaLogo, shape: 'strip' },
        { id: 'typefaces', src: cloudeaTypefaces, shape: 'banner' },
        { id: 'colours', src: cloudeaColours, shape: 'strip' },
        { id: 'website', src: cloudeaWebsite, isVideo: true, isOnRight: true },
        { id: 'phones', src: cloudeaPhones },
        { id: 'posts', src: cloudeaPosts, shape: 'banner' },
    ],
    garnizen: [
        { id: 'hero', src: garnizenHero, shape: 'wide' },
        { id: 'transition', src: garnizenTransition, isVideo: true, isOnRight: true },
        { id: 'treatments', src: garnizenTreatments, isVideo: true },
        { id: 'prices', src: garnizenPrices, shape: 'wide' },
    ],
} as const satisfies Record<ProjectId, readonly GalleryItem[]>

export type GalleryId<Id extends ProjectId> = (typeof galleryItems)[Id][number]['id']

// The mapped type lets TypeScript match a project's gallery with its labels.
export const galleries: { [Id in ProjectId]: readonly GalleryItem<GalleryId<Id>>[] } = galleryItems

export const findProject = (id: string) => projects.find((project) => project.id === id)

export function getProject(id: ProjectId) {
    const project = findProject(id)
    if (!project) throw new Error(`Unknown project: ${id}`)
    return project
}

export function projectAfter(id: ProjectId) {
    const next = projects[projects.indexOf(getProject(id)) + 1] ?? projects[0]
    return next.id
}

export const projectPath = (id: ProjectId, language: Language) =>
    pathInLanguage(`/projects/${id}`, language)

export const firstProjectLink = `#${projects[0].id}`
