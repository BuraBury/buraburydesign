import site from '@tanstack/react-start/server-entry'
import { withByteRange } from './server/withByteRange.ts'
import { withSecurityHeaders } from './server/withSecurityHeaders.ts'

async function respond(request: Request, env: Env) {
    // Safari plays a video only from a server that sends byte ranges, which static assets don't.
    if (new URL(request.url).pathname.endsWith('.mp4')) {
        return withByteRange(request, await env.ASSETS.fetch(request))
    }
    return site.fetch(request)
}

export default {
    fetch: async (request: Request, env: Env) => withSecurityHeaders(await respond(request, env)),
}
