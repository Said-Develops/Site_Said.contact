/*
  APP.JSX - Composant Principal
  =============================
  C'est le "chef d'orchestre" de l'application.
  Il importe et organise tous les autres composants.
*/

// Import du CSS global (Tailwind + nos styles)
import './index.css'

// Import des composants Layout
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'

// Import des sections
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Parcours from './components/sections/Parcours'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'

function App() {
  return (
    <>
      {/*
        Structure de la page :
        1. Header (navigation fixe en haut)
        2. Main (contient toutes les sections)
        3. Footer (pied de page)
      */}
      <Header />

      <main>
        <Hero />
        <About />
        <Skills />
        <Parcours />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
