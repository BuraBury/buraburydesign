import { expect, it } from 'vitest'
import { withSecurityHeaders } from './withSecurityHeaders.ts'

it('adds the security headers and keeps the rest of the response', async () => {
    const response = withSecurityHeaders(
        new Response('Not found', {
            status: 404,
            statusText: 'Not Found',
            headers: { 'Content-Type': 'text/html' },
        }),
    )

    expect(response.status).toBe(404)
    expect(response.statusText).toBe('Not Found')
    expect(await response.text()).toBe('Not found')
    expect(Object.fromEntries(response.headers)).toEqual({
        'content-type': 'text/html',
        'x-content-type-options': 'nosniff',
        'referrer-policy': 'strict-origin-when-cross-origin',
        'content-security-policy': "frame-ancestors 'none'",
    })
})

it('works on a response with immutable headers', () => {
    const redirect = Response.redirect('https://example.com/pl', 307)
    expect(() => redirect.headers.set('X-Test', '1')).toThrow()

    const response = withSecurityHeaders(redirect)

    expect(response.status).toBe(307)
    expect(response.headers.get('Location')).toBe('https://example.com/pl')
    expect(response.headers.get('X-Content-Type-Options')).toBe('nosniff')
})
