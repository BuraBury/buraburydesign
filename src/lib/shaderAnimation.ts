const vertexSource = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const maxPixelRatio = 1.5
const resolutionScale = 0.6
const longestStep = 50

function createProgram(gl: WebGLRenderingContext, fragmentSource: string) {
    const program = gl.createProgram()
    const sources = [
        [gl.VERTEX_SHADER, vertexSource],
        [gl.FRAGMENT_SHADER, fragmentSource],
    ] as const

    for (const [type, source] of sources) {
        const shader = gl.createShader(type)
        if (!shader) return null
        gl.shaderSource(shader, source)
        gl.compileShader(shader)
        gl.attachShader(program, shader)
        gl.deleteShader(shader)
    }

    gl.linkProgram(program)
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

function createPicture(gl: WebGLRenderingContext, fragmentSource: string) {
    const program = createProgram(gl, fragmentSource)
    if (!program) return null

    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'p')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const resolution = gl.getUniformLocation(program, 'resolution')
    const seconds = gl.getUniformLocation(program, 'seconds')

    return {
        resize(width: number, height: number) {
            gl.viewport(0, 0, width, height)
            gl.uniform2f(resolution, width, height)
        },
        draw(time: number) {
            gl.uniform1f(seconds, time)
            gl.drawArrays(gl.TRIANGLES, 0, 3)
        },
        dispose() {
            gl.deleteBuffer(buffer)
            gl.deleteProgram(program)
        },
    }
}

export function startShaderAnimation(canvas: HTMLCanvasElement, fragmentSource: string) {
    const gl = canvas.getContext('webgl', {
        antialias: false,
        alpha: false,
        failIfMajorPerformanceCaveat: true,
    })
    let picture = gl && createPicture(gl, fragmentSource)
    canvas.hidden = !picture
    if (!gl || !picture) return

    const listeners = new AbortController()
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    let seconds = Math.random() * 100
    let lastFrame = 0
    let nextFrame = 0
    let isVisible = false

    const animate = (milliseconds: number) => {
        seconds += Math.min(milliseconds - lastFrame, longestStep) / 1000
        lastFrame = milliseconds
        picture?.draw(seconds)
        nextFrame = requestAnimationFrame(animate)
    }

    const playOrPause = () => {
        cancelAnimationFrame(nextFrame)
        if (!isVisible || reducedMotion.matches) return
        lastFrame = performance.now()
        nextFrame = requestAnimationFrame(animate)
    }

    const resize = () => {
        const quality = Math.min(devicePixelRatio, maxPixelRatio) * resolutionScale
        canvas.width = Math.max(2, Math.trunc(canvas.clientWidth * quality))
        canvas.height = Math.max(2, Math.trunc(canvas.clientHeight * quality))
        picture?.resize(canvas.width, canvas.height)
        picture?.draw(seconds)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    const intersectionObserver = new IntersectionObserver((entries) => {
        isVisible = entries.at(-1)?.isIntersecting ?? false
        playOrPause()
    })
    // A hidden canvas never intersects, so its parent is watched instead.
    intersectionObserver.observe(canvas.parentElement ?? canvas)

    reducedMotion.addEventListener('change', playOrPause, listeners)

    canvas.addEventListener(
        'webglcontextlost',
        (event) => {
            // Without this the browser never restores the context.
            event.preventDefault()
            picture = null
            canvas.hidden = true
        },
        listeners,
    )
    canvas.addEventListener(
        'webglcontextrestored',
        () => {
            picture = createPicture(gl, fragmentSource)
            canvas.hidden = !picture
            resize()
        },
        listeners,
    )

    return () => {
        cancelAnimationFrame(nextFrame)
        listeners.abort()
        resizeObserver.disconnect()
        intersectionObserver.disconnect()
        picture?.dispose()
    }
}
