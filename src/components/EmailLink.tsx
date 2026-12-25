import { email } from '../data/links.ts'

export default function EmailLink({ className = '' }: { className?: string }) {
    return (
        <a
            href={`mailto:${email}`}
            className={`font-medium underline underline-offset-6 hover:decoration-2 ${className}`}
        >
            {email}
        </a>
    )
}
