import '@fontsource/cormorant-garamond/latin-400.css'
import '@fontsource/cormorant-garamond/latin-ext-400.css'
import wordmark from '../assets/garnizen-wordmark.webp'
import grain from '../assets/garnizen-grain.svg'
import gradient from '../shaders/garnizen.glsl?raw'
import ShaderCanvas from './ShaderCanvas.tsx'

export default function GarnizenArtwork() {
    return (
        <>
            <div className="garnizen-still absolute inset-0" />
            <ShaderCanvas shader={gradient} />
            <div
                className="absolute inset-0 opacity-55 mix-blend-overlay"
                style={{ backgroundImage: `url("${grain}")` }}
            />
            <div className="project-logo garnizen-logo">
                <img src={wordmark} alt="" width={1640} height={387} loading="lazy" />
                <p
                    lang="pl"
                    className="text-center font-garnizen text-[#f4efe7] leading-[1.2] whitespace-nowrap antialiased"
                >
                    Nadchodzi coś pięknego…
                </p>
            </div>
        </>
    )
}
