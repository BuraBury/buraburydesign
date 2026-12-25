function parseRange(header: string, size: number) {
    const [, first, last] = /^bytes=(\d*)-(\d*)$/.exec(header) ?? []
    if (!first && !last) return null
    const start = first ? Number(first) : Math.max(size - Number(last), 0)
    const end = first && last ? Math.min(Number(last), size - 1) : size - 1
    return { start, end }
}

export async function withByteRange(request: Request, response: Response) {
    if (response.status !== 200) return response

    const headers = new Headers(response.headers)
    headers.set('Accept-Ranges', 'bytes')

    const header = request.headers.get('Range')
    if (!header || request.method !== 'GET') return new Response(response.body, { headers })

    const file = await response.arrayBuffer()
    const range = parseRange(header, file.byteLength)
    if (!range) return new Response(file, { headers })

    const { start, end } = range
    if (start > end) {
        return new Response(null, {
            status: 416,
            headers: { 'Content-Range': `bytes */${file.byteLength}` },
        })
    }

    headers.set('Content-Range', `bytes ${start}-${end}/${file.byteLength}`)
    headers.set('Content-Length', String(end - start + 1))
    return new Response(file.slice(start, end + 1), { status: 206, headers })
}
