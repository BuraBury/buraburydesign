import { expect, it } from 'vitest'
import { withByteRange } from './withByteRange.ts'

const ask = (range?: string) =>
    withByteRange(
        new Request('https://example.com/film.mp4', { headers: range ? { Range: range } : {} }),
        new Response('0123456789', { headers: { 'Content-Type': 'video/mp4' } }),
    )

it.each([
    ['bytes=0-1', '01', 'bytes 0-1/10'],
    ['bytes=7-', '789', 'bytes 7-9/10'],
    ['bytes=-3', '789', 'bytes 7-9/10'],
    ['bytes=8-99', '89', 'bytes 8-9/10'],
])('answers %s with that part of the file', async (range, body, contentRange) => {
    const response = await ask(range)

    expect(response.status).toBe(206)
    expect(response.headers.get('Content-Range')).toBe(contentRange)
    expect(response.headers.get('Content-Type')).toBe('video/mp4')
    expect(await response.text()).toBe(body)
})

it('sends the whole file when no part is asked for', async () => {
    const response = await ask()

    expect(response.status).toBe(200)
    expect(response.headers.get('Accept-Ranges')).toBe('bytes')
    expect(await response.text()).toBe('0123456789')
})

it('refuses a range past the end of the file', async () => {
    expect((await ask('bytes=10-')).status).toBe(416)
})
