import { createServerFn } from '@tanstack/react-start'
import { getRequestHeader } from '@tanstack/react-start/server'
import { deliverContactMessage } from '../server/deliverContactMessage.ts'
import { parseContactMessage } from './contactMessage.ts'

export const sendContactMessage = createServerFn({ method: 'POST' })
    .validator(parseContactMessage)
    .handler(({ data }) =>
        deliverContactMessage(data, getRequestHeader('cf-connecting-ip') ?? 'unknown'),
    )
