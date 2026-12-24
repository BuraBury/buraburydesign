import { useHydrated } from '@tanstack/react-router'
import { useLayoutEffect, useRef, useState, type ChangeEvent, type SubmitEvent } from 'react'
import { InputField, TextAreaField } from '../components/FormField.tsx'
import { email } from '../data/links.ts'
import { serviceIds } from '../data/services.ts'
import { useTexts } from '../hooks/useTexts.ts'
import { findErrors, isTooLong, maxLengths, type FieldErrors } from '../lib/contactMessage.ts'
import { sendContactMessage } from '../lib/sendContactMessage.ts'

export default function ContactForm() {
    const [sent, setSent] = useState(false)

    return sent ? <ThankYou /> : <MessageForm onSent={() => setSent(true)} />
}

function MessageForm({ onSent }: { onSent: () => void }) {
    const { contact } = useTexts()
    const hydrated = useHydrated()
    const [status, setStatus] = useState<'idle' | 'sending' | 'failed'>('idle')
    const [errors, setErrors] = useState<FieldErrors>({})

    async function submit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        if (status === 'sending') return

        const form = event.currentTarget
        const data = new FormData(form)
        const found = findErrors(data)
        setErrors(found)
        const [firstInvalid] = Object.keys(found)
        if (firstInvalid) {
            form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
            return
        }

        setStatus('sending')
        try {
            await sendContactMessage({ data })
            onSent()
        } catch {
            setStatus('failed')
        }
    }

    function updateErrors({ target }: ChangeEvent<HTMLFormElement>) {
        const error = target.name === 'message' && isTooLong(target.value) ? 'tooLong' : undefined
        setErrors((current) => ({ ...current, [target.name]: error }))
    }

    return (
        <form
            noValidate
            onSubmit={submit}
            onChange={updateErrors}
            className="flex flex-col gap-6.5"
        >
            <InputField
                label={contact.fields.name}
                error={errors.name && contact.errors.name[errors.name]}
                name="name"
                autoComplete="name"
                required
                maxLength={maxLengths.name}
            />
            <InputField
                label={contact.fields.email}
                error={errors.email && contact.errors.email[errors.email]}
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={maxLengths.email}
            />
            <ServiceChoices />
            <TextAreaField
                label={contact.fields.message}
                error={errors.message && contact.errors.message[errors.message]}
                name="message"
                rows={3}
                required
            />
            <BotTrap />
            <button
                type="submit"
                disabled={!hydrated}
                aria-disabled={status === 'sending'}
                className="min-h-13.5 cursor-pointer self-start bg-orange px-8.5 font-medium transition-colors hover:bg-ink hover:text-cream disabled:cursor-wait aria-disabled:cursor-wait"
            >
                {status === 'sending' ? contact.sending : contact.send}
            </button>
            {status === 'failed' && (
                <p role="alert">
                    {contact.failed}{' '}
                    <a href={`mailto:${email}`} className="font-medium underline">
                        {email}
                    </a>
                </p>
            )}
        </form>
    )
}

function ServiceChoices() {
    const { contact, services } = useTexts()

    return (
        <fieldset className="min-w-0">
            <legend className="mb-1.5 font-medium">{contact.fields.services}</legend>
            <div className="flex flex-wrap gap-x-5">
                {serviceIds.map((id) => (
                    <label key={id} className="flex min-h-11 flex-[1_1_12.5rem] items-center gap-3">
                        <input
                            type="checkbox"
                            name="service"
                            value={id}
                            className="size-5 flex-none accent-rust"
                        />
                        {services.items[id].name}
                    </label>
                ))}
            </div>
        </fieldset>
    )
}

function BotTrap() {
    return (
        <div aria-hidden="true" className="sr-only">
            <input name="topic" tabIndex={-1} autoComplete="off" />
        </div>
    )
}

function ThankYou() {
    const { heading, text } = useTexts().contact.sent
    const headingRef = useRef<HTMLHeadingElement>(null)

    useLayoutEffect(() => {
        headingRef.current?.focus()
    }, [])

    return (
        <div className="flex min-h-80 flex-col justify-center gap-3">
            <h3 ref={headingRef} tabIndex={-1} className="text-3xl leading-[1.1] outline-none">
                {heading}
            </h3>
            <p>{text}</p>
        </div>
    )
}
