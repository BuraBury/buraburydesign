import About from '../sections/About.tsx'
import Contact from '../sections/Contact.tsx'
import Hero from '../sections/Hero.tsx'
import Navbar from '../sections/Navbar.tsx'
import Projects from '../sections/Projects.tsx'
import Services from '../sections/Services.tsx'

export default function HomePage() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Projects />
                <Services />
                <About />
                <Contact />
            </main>
        </>
    )
}
