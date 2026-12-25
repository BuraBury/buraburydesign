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
import garnizenTreatments from '../assets/projects/garnizen-treatments.mp4'
import garnizenTransition from '../assets/projects/garnizen-transition.mp4'
import { pathInLanguage, type Language } from './languages.ts'

export type GalleryItem = {
    id: string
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
        gallery: [
            { id: 'emblem', src: cloudea, shape: 'wide' },
            { id: 'logo', src: cloudeaLogo, shape: 'strip' },
            { id: 'typefaces', src: cloudeaTypefaces, shape: 'banner' },
            { id: 'colours', src: cloudeaColours, shape: 'strip' },
            { id: 'website', src: cloudeaWebsite, isVideo: true, isOnRight: true },
            { id: 'phones', src: cloudeaPhones },
            { id: 'posts', src: cloudeaPosts, shape: 'banner' },
        ],
    },
    {
        id: 'garnizen',
        name: 'Garnizen',
        domain: 'garnizen.com',
        images: { phone: garnizenPhone, tablet: garnizenTablet, desktop: garnizen },
        className:
            'bg-[#3d1918] text-cream [--shade:rgb(34_13_12/92%),rgb(34_13_12/72%)_55%,rgb(34_13_12/0%)]',
        gallery: [
            { id: 'transition', src: garnizenTransition, isVideo: true, isOnRight: true },
            { id: 'treatments', src: garnizenTreatments, isVideo: true },
        ],
    },
] as const

type Project = (typeof projects)[number]

export type ProjectId = Project['id']

export type GalleryId<Id extends ProjectId> = Extract<Project, { id: Id }>['gallery'][number]['id']

export const findProject = (id: string) => projects.find((project) => project.id === id)

export const projectAfter = (id: ProjectId) =>
    projects[(projects.findIndex((project) => project.id === id) + 1) % projects.length].id

export const projectPath = (id: ProjectId, language: Language) =>
    pathInLanguage(`/projects/${id}`, language)

export const firstProjectLink = `#${projects[0].id}`
