import type { Language } from '../data/languages.ts'
import { email, github, instagram, ownerName, siteName, siteUrl } from '../data/links.ts'
import { serviceIds, startingPrices } from '../data/services.ts'
import { texts } from '../data/texts.ts'

const businessId = `${siteUrl}/#business`

export function structuredData(language: Language) {
    const { meta, services } = texts[language]

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': `${siteUrl}/#website`,
                name: siteName,
                url: siteUrl,
                inLanguage: ['en', 'pl'],
                publisher: { '@id': businessId },
            },
            {
                '@type': 'Organization',
                '@id': businessId,
                name: siteName,
                description: meta.description,
                url: siteUrl,
                logo: `${siteUrl}/icon.png`,
                image: `${siteUrl}/link-preview.jpg`,
                email,
                sameAs: [instagram, github],
                founder: { '@type': 'Person', name: ownerName },
                makesOffer: serviceIds.map((id) => ({
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: services.items[id].name,
                        description: services.items[id].text,
                    },
                    priceSpecification: {
                        '@type': 'PriceSpecification',
                        minPrice: startingPrices[id],
                        priceCurrency: 'PLN',
                    },
                })),
            },
        ],
    }
}
