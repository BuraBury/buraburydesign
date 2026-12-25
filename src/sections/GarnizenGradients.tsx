import '@fontsource/cormorant-garamond/latin-400.css'
import '@fontsource/cormorant-garamond/latin-ext-400.css'
import MoodGradient from '../components/MoodGradient.tsx'
import { garnizenGradients } from '../data/garnizenGradients.ts'
import { useTexts } from '../hooks/useTexts.ts'

export default function GarnizenGradients() {
    const { heading, text, items } = useTexts().projects.gradients

    return (
        <section className="pt-10 text-sm">
            <h2 className="text-service">{heading}</h2>
            <p className="mt-3 mb-6 max-w-150">{text}</p>
            <ul className="grid gap-3 sm:grid-cols-3">
                {garnizenGradients.map((gradient) => (
                    <li key={gradient.id} className="rising grid grid-cols-2 gap-3 sm:block">
                        <MoodGradient gradient={gradient} />
                        <div className="sm:mt-3">
                            <h3 className="font-medium tracking-normal">
                                {items[gradient.id].name}
                            </h3>
                            <p className="mt-1">{items[gradient.id].colours}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}
