import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Jubileum from './components/Jubileum.jsx'
import Stage from './components/Stage.jsx'
import About from './components/About.jsx'
import Gigs from './components/Gigs.jsx'
import Contact, { Footer } from './components/Contact.jsx'
import { useReveal } from './hooks.js'

export default function App() {
  useReveal()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Jubileum />
        <Stage />
        <About />
        <Gigs />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
