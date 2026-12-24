import type { Texts } from './texts.ts'

export const en: Texts = {
    meta: {
        title: 'BuraBury design | Brand and web design for the beauty industry',
        description:
            'Logos, branding, websites and social templates for people who make others feel good.',
        imageAlt: 'The cream BB emblem on a grainy dark gradient with orange and purple glows',
    },
    nav: {
        label: 'Menu',
        open: 'Open menu',
        close: 'Close menu',
        language: 'Language',
        projects: 'Projects',
        services: 'Services',
        contact: 'Contact',
    },
    hero: {
        tagline: 'Brand and web design',
        lead: 'Logos, branding, websites and social templates for people who make others feel good.',
    },
    projects: {
        heading: 'My projects',
        cloudea: {
            status: 'Live',
            text: 'Prices, pretty nails and booking, all in one place. For a nail studio in Zgorzelec, in Polish and German.',
            imageAlt: 'Cloudea home page: a dark oval emblem on a pearl background',
        },
        garnizen: {
            status: 'Launching soon',
            text: 'A calm little corner of the internet for a beauty and body-therapy studio in Gdańsk.',
            imageAlt:
                'Garnizen holding page: the white Garnizen logo on a grainy garnet and copper gradient',
        },
    },
    services: {
        heading: 'What can I make for you?',
        items: {
            logo: {
                name: 'Logo design',
                text: 'I draw your logo from scratch, after a proper chat about you and your style.',
            },
            brand: {
                name: 'Brand book and identity',
                text: 'I pick your colours and fonts, set the mood, and put it all in one easy guide. I can also design your price list, gift cards and business cards to match.',
            },
            website: {
                name: 'Website development',
                text: 'I design and code your site myself, so everything matches your brand, down to the last button. And once it’s live, I’m still here to help with updates and fixes.',
            },
            social: {
                name: 'Social media templates',
                text: 'I design posts and stories in your style. You just swap the photo and text, and post.',
            },
        },
    },
    about: {
        heading: 'Hi, I’m Paulina',
        work: 'A web developer with a soft spot for the beauty industry. You do the glow-ups, I make sure they look just as good online.',
        life: 'When I’m not working, I’m out surfing. I also love dogs, so you’ll have to send me your dog pics.',
        photoAlt:
            'Paulina in a pink cap and sunglasses, in front of red flowers and a sunlit stone wall',
        instagram: 'Follow me on Instagram',
        github: 'See my code on GitHub',
    },
    contact: {
        heading: 'Wanna collaborate?',
        lead: 'A rough idea is enough to start.',
        fields: {
            name: 'Your name',
            email: 'Email',
            services: 'What do you need?',
            message: 'Message',
        },
        errors: {
            name: { missing: 'Add your name' },
            email: {
                missing: 'Add your email',
                invalid: 'Check your email address, something looks off',
            },
            message: {
                missing: 'Write me a few words',
                tooLong: 'That’s a bit long, keep it to 500 words',
            },
        },
        send: 'Send message',
        sending: 'Sending…',
        failed: 'That didn’t send. Try again, or email me at',
        sent: {
            title: 'Thanks for reaching out',
            heading: 'Got your email!',
            text: 'I’ll write back as soon as possible. Cheers.',
        },
    },
    footer: { mail: 'mail', madeIn: 'Made in Poland' },
    notFound: { title: 'This page doesn’t exist', back: 'Back to the home page' },
}
