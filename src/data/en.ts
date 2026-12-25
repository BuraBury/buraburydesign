import type { Texts } from './texts.ts'

export const en: Texts = {
    meta: {
        title: 'BuraBury design | Brand and web design for the beauty industry',
        description:
            'Logos, branding, websites and social media templates for those who make the world more beautiful.',
        imageAlt: 'The cream BB emblem on a grainy dark gradient with orange and purple glows',
    },
    nav: {
        label: 'Menu',
        open: 'Open menu',
        close: 'Close menu',
        language: 'Language',
        projects: 'Projects',
        services: 'Services',
        about: 'About me',
        contact: 'Contact',
    },
    hero: {
        tagline: 'Brand and web design',
        lead: 'Logos, branding, websites and social media templates for those who make the world more beautiful.',
    },
    projects: {
        heading: 'Projects',
        open: 'See the project',
        next: 'Next project',
        pause: 'Pause the video',
        play: 'Play the video',
        gradients: {
            heading: 'Gradients',
            text: 'The colours drift slowly, like candlelight.',
            items: {
                plum: { name: 'Ritual', colours: 'Plum, marsala, dusty rose and copper' },
                olive: { name: 'Knowledge', colours: 'Olive, walnut, taupe and copper' },
                cream: { name: 'Calm', colours: 'Cream, porcelain, linen, rose and copper' },
            },
        },
        items: {
            cloudea: {
                status: 'Live',
                text: 'Great nails and online booking, all in one place. A nail studio in Zgorzelec.\nWebsite in Polish and German.',
                imageAlt: 'Cloudea home page: a dark oval emblem on a pearl background',
                description:
                    'The logo combines the letter C with the shape of a nail. Its elements bring to mind strokes of nail polish.',
                scope: ['Logo', 'Brand book', 'Website', 'Social media templates'],
                gallery: {
                    emblem: 'Dark oval Cloudea emblem on a pearl background',
                    logo: 'Logo from the brand book: the full Cloudea Studio logo, and the oval emblem on its own',
                    colours:
                        'Colour palette from the brand book: beige as the primary colour, brown as the secondary and blue as the accent',
                    typefaces:
                        'Typefaces from the brand book: Snell Roundhand and Jost, in beige on brown',
                    website:
                        'Scroll through the Cloudea website: pearl first screen, price list, about, gallery and contact',
                    phones: 'Price list and about section of the website on two phones',
                    posts: 'Four social media posts: a photo cover, a price list, a text slide and the emblem on pearl',
                },
            },
            garnizen: {
                status: 'Launching soon',
                text: 'A calm little corner of the internet for a beauty and body-therapy studio in Gdańsk.',
                imageAlt:
                    'Garnizen holding page: the white Garnizen logo on a grainy garnet and copper gradient',
                description: 'Modern web page design, highly responsive and sophisticated.',
                scope: ['Website'],
                gallery: {
                    transition:
                        'The first screen of the Garnizen website turns into an arch that opens onto the studio',
                    treatments:
                        'Two phones: three treatment cards sliding over one another, and the price list with a voucher stamp',
                },
            },
        },
    },
    services: {
        heading: 'What can I make for you?',
        priceFrom: 'from',
        items: {
            logo: {
                name: 'Logo design',
                text: 'We talk about what you need, and I draw your logo. I get to know your style and refine the design until it fits you.',
            },
            brand: {
                name: 'Brand book and identity',
                text: 'Together we choose the colours, text styles, textures and effects that capture the mood of your brand. At the end you get a simple guide with everything collected and explained in one place. Consistent branding makes your business stand out and stay in people’s minds.',
            },
            website: {
                name: 'Website development',
                text: 'I’m a full-stack developer with 10 years of commercial experience. I’ll design and code your website myself, so everything will be just the way you want it, down to the last button. And once it’s live, I’ll help with changes and fixes. I offer ongoing support too.',
            },
            social: {
                name: 'Social media templates',
                text: 'I also design social media content in your style. You just swap the photo and text, then post.',
            },
        },
    },
    about: {
        heading: 'Hi, I’m Paulina',
        work: 'I’ve been building websites professionally for 10 years as a full-stack developer. I have a soft spot for the beauty industry, and wellness projects are my favourite.\nYou do the glow-ups, and I make sure they look just as good online.',
        life: 'After work I surf and swoon over dogs.',
        photoAlt:
            'Paulina in a pink cap and sunglasses, in front of red flowers and a sunlit stone wall',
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
    notFound: { title: 'This page doesn’t exist', back: 'Back to the home page' },
}
