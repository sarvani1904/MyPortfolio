import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Footer from './components/Footer'

function App() {
  

  return (
    <>
    <Navbar/>
    <Education/>
    <Skills/>
    <Projects/>
    <Footer/>
        
    </>
  )
}

export default App
