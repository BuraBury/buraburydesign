import type { ReactNode } from 'react'

type Props = { href: string; className?: string; children: ReactNode }

export default function ButtonLink({ href, className = '', children }: Props) {
    return (
        <a
            href={href}
            className={`flex min-h-12 w-fit items-center bg-orange px-6 headline text-xl text-ink transition-colors hover:bg-ink hover:text-cream ${className}`}
        >
            {children}
        </a>
    )
}
