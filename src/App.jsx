import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Credits from './components/Credits.jsx'

function App() {
  return (
    <>
    <Nav />
   <Hero />
   <About />
   <Experience />
   <Projects />
   <Credits />
   </>
  )
}
export default App
