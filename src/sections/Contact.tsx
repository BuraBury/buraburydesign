import { useState } from 'react'
import EmailLink from '../components/EmailLink.tsx'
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
            <GrainGradient glows={contactGlows} />
            <div className="contact relative flex min-h-below-navbar flex-col px-gutter">
                <section className="contact-columns my-auto">
                    <div className="contact-intro">
                        <h2 className="headline">{sent ? contact.sent.title : contact.heading}</h2>
                        {!sent && <p className="max-w-100">{contact.lead}</p>}
                        <EmailLink className="leading-snug" />
                    </div>
                    <div className="contact-card min-w-0 bg-cream text-ink">
                        {sent ? <ThankYou /> : <ContactForm onSent={() => setSent(true)} />}
                    </div>
                </section>
                <Footer />
            </div>
        </div>
    )
}
