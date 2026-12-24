import { wordmark } from '../data/links.ts'

export default function Footer() {
    return (
        <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm">
            <span>{wordmark}</span>
            <span lang="en">Made in Poland</span>
        </footer>
    )
}
