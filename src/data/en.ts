import { ownerName } from './links.ts'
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
        lead: 'Logos, branding, websites and social media templates for those who make the world more beautiful.',
        invite: 'Say hi!',
    },
    projects: {
        heading: 'projects',
        open: 'See the project',
        next: 'Next project',
        contactPrompt: 'Like what you see?',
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
                text: 'Pretty nails and online booking, all in one place. A nail studio in Zgorzelec.\nWebsite in Polish and German.',
                imageAlt: 'Cloudea home page: a dark oval emblem on a pearl background',
                description:
                    'The logo combines the letter C with the shape of a nail. Its elements bring to mind strokes of nail polish. The website is in Polish and German. Appointments can be booked online through the website.',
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
                description:
                    'Modern web page design, highly responsive and sophisticated. The website design matches the interior of the salon. Its colours and graphic elements echo the walls and the boards on the ceiling.',
                scope: ['Website'],
                gallery: {
                    hero: 'First screen of the Garnizen website: the white logo on a grainy garnet and copper gradient',
                    transition:
                        'The first screen of the Garnizen website turns into an arch that opens onto the studio',
                    treatments: 'Three treatment cards sliding over one another on a phone',
                    prices: 'The Garnizen price list on a laptop screen and on a phone, with a voucher stamp',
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
        work: 'I’m the creative mind behind bura.bury design studio. I cater to what each client needs, with one goal: the best branding, web design and website implementation there is.\nMy area of expertise is the beauty industry.',
        life: 'After work I surf and swoon over dogs.',
        photoAlt:
            'Paulina in a pink cap and sunglasses, in front of red flowers and a sunlit stone wall',
    },
    contact: {
        invite: 'Let’s talk',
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
    privacy: {
        link: 'Privacy',
        title: 'Privacy policy',
        description: 'What happens to your details when you write to me through this website.',
        updated: 'Last updated: 25 December 2026',
        controller: `I’m ${ownerName}, and I run BuraBury design. I’m the controller of the personal data you send me through this website. You can reach me about it at`,
        sections: [
            {
                heading: 'What I collect',
                text: 'When you use the contact form, I get your name, your email address, the services you tick and your message. You don’t have to give me any of this, but without your name, email and message I can’t reply.\nThe form also uses your IP address for a moment, to stop anyone from sending too many messages at once. It isn’t added to your message.',
            },
            {
                heading: 'Why I need it',
                text: 'I use your details to reply to you and, if you’re interested, to prepare an offer. The legal basis is taking steps at your request before entering into a contract (Article 6(1)(b) GDPR) and my legitimate interest in answering messages and protecting the form from abuse (Article 6(1)(f) GDPR).\nI don’t send newsletters, sell your data or make automated decisions about you.',
            },
            {
                heading: 'Who helps me handle it',
                text: 'The website runs on Cloudflare, and messages arrive in my Gmail inbox, which is run by Google. Both may process data outside the European Economic Area, including in the United States, with the safeguards the GDPR requires.',
            },
            {
                heading: 'How long I keep it',
                text: 'I keep your message for as long as I need it to reply and talk about your project. If we work together, I keep what the law requires, for example for tax purposes, for as long as it requires.',
            },
            {
                heading: 'Your rights',
                text: 'You can ask me for a copy of your data, and to correct it, delete it, limit how I use it or transfer it. You can also object to my using it. An email is enough.\nIf you think I’m handling your data wrongly, you can complain to the President of the Personal Data Protection Office in Poland (UODO), or to the authority in your own country.',
            },
            {
                heading: 'Cookies',
                text: 'I don’t set any cookies or use analytics on this website.',
            },
        ],
    },
    notFound: { title: 'This page doesn’t exist', back: 'Back to the home page' },
}
