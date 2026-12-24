import cloudeaPhone from '../assets/cloudea-phone.webp'
import cloudeaTablet from '../assets/cloudea-tablet.webp'
import cloudea from '../assets/cloudea.webp'
import garnizenPhone from '../assets/garnizen-phone.webp'
import garnizenTablet from '../assets/garnizen-tablet.webp'
import garnizen from '../assets/garnizen.webp'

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
] as const

export type ProjectId = (typeof projects)[number]['id']

export const firstProjectLink = `#${projects[0].id}`
