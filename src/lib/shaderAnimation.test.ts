import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { startShaderAnimation } from './shaderAnimation.ts'

const drawArrays = vi.fn()
const uniform1f = vi.fn()
const uniform2f = vi.fn()
const viewport = vi.fn()
const deleteProgram = vi.fn()
const getProgramParameter = vi.fn()
const disconnect = vi.fn()
const frames = new Map<number, FrameRequestCallback>()
let motionPreference: EventTarget & { matches: boolean }
let resize: () => void
let showOnScreen: (...changes: boolean[]) => void

function nextFrame(milliseconds = 0) {
    const callbacks = [...frames.values()]
    frames.clear()
    callbacks.forEach((callback) => callback(milliseconds))
}

function changeReducedMotion(matches: boolean) {
    motionPreference.matches = matches
    motionPreference.dispatchEvent(new Event('change'))
}

function start({ reducedMotion = false } = {}) {
    motionPreference = Object.assign(new EventTarget(), { matches: reducedMotion })
    vi.stubGlobal('matchMedia', () => motionPreference)
    const gl = new Proxy(
        { drawArrays, uniform1f, uniform2f, viewport, deleteProgram, getProgramParameter },
        { get: (target, key) => Reflect.get(target, key) ?? (() => ({})) },
    )
    const canvas = document.createElement('canvas')
    canvas.getContext = (() => gl) as never
    document.body.replaceChildren(canvas)
    return { canvas, stop: startShaderAnimation(canvas, '') }
}

beforeEach(() => {
    let lastId = 0
    getProgramParameter.mockReturnValue(true)
    vi.spyOn(performance, 'now').mockReturnValue(0)
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
        frames.set(++lastId, callback)
        return lastId
    })
    vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id))
    vi.stubGlobal(
        'ResizeObserver',
        class {
            constructor(callback: () => void) {
                resize = callback
            }
            observe() {}
            disconnect = disconnect
        },
    )
    vi.stubGlobal(
        'IntersectionObserver',
        class {
            constructor(callback: (entries: object[]) => void) {
                showOnScreen = (...changes) =>
                    callback(changes.map((isIntersecting) => ({ isIntersecting })))
            }
            observe() {}
            disconnect = disconnect
        },
    )
})

afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    vi.clearAllMocks()
    frames.clear()
    document.body.replaceChildren()
})

it('draws a single still frame with reduced motion', () => {
    start({ reducedMotion: true })
    resize()
    showOnScreen(true)
    nextFrame()

    expect(drawArrays).toHaveBeenCalledOnce()
})

it('stops and starts when the reduced motion setting changes', () => {
    start()
    showOnScreen(true)
    changeReducedMotion(true)
    nextFrame()
    expect(drawArrays).not.toHaveBeenCalled()

    changeReducedMotion(false)
    nextFrame()
    expect(drawArrays).toHaveBeenCalledOnce()
})

it('fills the canvas after a resize', () => {
    const { canvas } = start()
    vi.stubGlobal('devicePixelRatio', 1)
    vi.spyOn(canvas, 'clientWidth', 'get').mockReturnValue(1000)
    vi.spyOn(canvas, 'clientHeight', 'get').mockReturnValue(500)
    resize()

    expect([canvas.width, canvas.height]).toEqual([600, 300])
    expect(viewport).toHaveBeenLastCalledWith(0, 0, 600, 300)
    expect(uniform2f).toHaveBeenLastCalledWith(expect.anything(), 600, 300)
})

it('moves only while on screen', () => {
    start()
    nextFrame()
    expect(drawArrays).not.toHaveBeenCalled()

    showOnScreen(true)
    nextFrame()
    nextFrame()
    expect(drawArrays).toHaveBeenCalledTimes(2)

    showOnScreen(false)
    nextFrame()
    expect(drawArrays).toHaveBeenCalledTimes(2)
})

it('keeps moving after it left the screen and came straight back', () => {
    start()
    showOnScreen(false, true)
    nextFrame()

    expect(drawArrays).toHaveBeenCalledOnce()
})

it('carries on where it stopped after a break', () => {
    const drawnSecond = () => uniform1f.mock.lastCall![1]
    start()
    showOnScreen(true)
    nextFrame(10)
    const beforeBreak = drawnSecond()
    nextFrame(60_000)

    expect(drawnSecond() - beforeBreak).toBeCloseTo(0.05)
})

it('shows the still background while the graphics context is lost', () => {
    const { canvas } = start()
    const contextLost = new Event('webglcontextlost', { cancelable: true })
    canvas.dispatchEvent(contextLost)

    expect(contextLost.defaultPrevented).toBe(true)
    expect(canvas).not.toBeVisible()

    canvas.dispatchEvent(new Event('webglcontextrestored'))

    expect(canvas).toBeVisible()
    expect(drawArrays).toHaveBeenCalledOnce()
})

it('makes way for the still background when the shader does not run', () => {
    getProgramParameter.mockReturnValue(false)

    expect(start().canvas).not.toBeVisible()
})

it('cleans up when it is stopped', () => {
    const { canvas, stop } = start()
    showOnScreen(true)
    stop?.()
    changeReducedMotion(false)
    canvas.dispatchEvent(new Event('webglcontextlost'))
    nextFrame()

    expect(drawArrays).not.toHaveBeenCalled()
    expect(canvas).toBeVisible()
    expect(disconnect).toHaveBeenCalledTimes(2)
    expect(deleteProgram).toHaveBeenCalledOnce()
})
