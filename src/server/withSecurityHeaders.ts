// Static files get the same headers from public/_headers, so change both together.
const securityHeaders = {
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Content-Security-Policy': "frame-ancestors 'none'",
}

export function withSecurityHeaders(response: Response) {
    const headers = new Headers(response.headers)
    for (const [name, value] of Object.entries(securityHeaders)) headers.set(name, value)

    const { status, statusText } = response
    return new Response(response.body, { status, statusText, headers })
}
