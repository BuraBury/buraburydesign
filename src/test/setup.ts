import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// jsdom lacks these browser features.
vi.stubGlobal('scrollTo', () => {})
Object.defineProperty(document, 'fonts', { value: { load: async () => [] } })
HTMLDialogElement.prototype.showModal = function () {
    this.open = true
}
HTMLDialogElement.prototype.close = function () {
    this.open = false
    this.dispatchEvent(new Event('close'))
}

afterEach(cleanup)

// jsdom has no canvas and warns about every one.
HTMLCanvasElement.prototype.getContext = () => null
