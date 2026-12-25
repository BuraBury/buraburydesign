import site from '@tanstack/react-start/server-entry'
import { withByteRange } from './lib/withByteRange.ts'

type Env = { ASSETS: { fetch: (request: Request) => Promise<Response> } }

export default {
    async fetch(request: Request, env: Env) {
        // Safari plays a video only from a server that sends byte ranges, which static assets don't.
        if (new URL(request.url).pathname.endsWith('.mp4')) {
            return withByteRange(request, await env.ASSETS.fetch(request))
        }
        return site.fetch(request)
    },
}
