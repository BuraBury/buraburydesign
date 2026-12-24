import { useState } from 'react'
import GrainGradient from '../components/GrainGradient.tsx'
import { contactGlows } from '../data/glows.ts'
import { useTexts } from '../hooks/useTexts.ts'
import ContactForm from './ContactForm.tsx'
import Footer from './Footer.tsx'
import ThankYou from './ThankYou.tsx'

export default function Contact() {
    const { contact } = useTexts()
    const [sent, setSent] = useState(false)

    return (
        <div id="contact" className="relative isolate bg-night text-cream">
            <GrainGradient glows={contactGlows} grain={0.12} />
            <div className="relative flex flex-col gap-[clamp(3.5rem,7vw,6.5rem)] px-gutter pt-section pb-8">
                <section className="flex flex-wrap gap-x-16 gap-y-10">
                    <div className="flex min-w-0 flex-[1_1_20rem] flex-col gap-5">
                        <h2 className="text-heading">
                            {sent ? contact.sent.title : contact.heading}
                        </h2>
                        {!sent && <p className="max-w-100">{contact.lead}</p>}
                    </div>
                    <div className="min-w-0 flex-[1_1_20rem] bg-cream p-[clamp(1.5rem,3.4vw,3rem)] text-ink">
                        {sent ? <ThankYou /> : <ContactForm onSent={() => setSent(true)} />}
                    </div>
                </section>
                <Footer />
            </div>
        </div>
    )
}
