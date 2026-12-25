import { expect, it } from 'vitest'
import { structuredData } from './structuredData.ts'

it.each([
    ['en', 'Logo design'],
    ['pl', 'Projekt logo'],
] as const)('offers the services in %s with their starting prices', (language, name) => {
    const [, business] = structuredData(language)['@graph']

    expect(business?.makesOffer).toContainEqual(
        expect.objectContaining({
            itemOffered: expect.objectContaining({ name }),
            priceSpecification: expect.objectContaining({ minPrice: 500, priceCurrency: 'PLN' }),
        }),
    )
})
