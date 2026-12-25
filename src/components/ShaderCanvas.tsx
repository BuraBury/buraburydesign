import { useEffect, useRef } from 'react'
import { startShaderAnimation } from '../lib/shaderAnimation.ts'

export default function ShaderCanvas({ shader }: { shader: string }) {
    const canvas = useRef<HTMLCanvasElement>(null)

    useEffect(() => startShaderAnimation(canvas.current!, shader), [shader])

    return <canvas ref={canvas} className="absolute inset-0 size-full" />
}
