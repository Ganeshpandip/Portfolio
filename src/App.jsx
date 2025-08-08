import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'

import './App.css'
import Home from './components/Home'
import Nav from './components/Nav'
import About from './components/About'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Projects from './components/Projects'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Nav />
      <div id='Home'>
        <Home />
      </div>
      <div id='About'>
        <About />
      </div>
      <div id="skill">
          <Skills />
      </div>
        <div id='Project'>
          <Projects />

      </div>
        <div id='Contact'>
        <Contact />

      </div>
    </>
  )
}

export default App
