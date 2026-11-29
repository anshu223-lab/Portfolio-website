import Navbar from './components/Navbar'
import Footer from './components/Footer'
import GridBackground from './components/GridBackground'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Journey from './sections/Journey'
import GithubActivity from './sections/GithubActivity'
import Contact from './sections/Contact'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <GridBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <GithubActivity />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
