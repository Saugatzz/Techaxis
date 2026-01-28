import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Content from './components/Content.jsx'
import Banner from './components/Banner.jsx'
import Double from './components/Double.jsx'
import Choose from './components/Choose.jsx'
import Placement from './components/Placement.jsx'
import Industry from './components/Industry.jsx'
import Works from './components/Works.jsx'
import Trainers from './components/Trainers.jsx'
import Students from './components/Student.jsx'
import FAQSection from './components/faq-section.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <Navbar />
        <Content />
        <Banner />
        <Double />
        <Choose />
        <Placement />
        <Industry />
        <Works />
        <Trainers />
        <Students />
        <FAQSection />
        </>
  )
}

export default App
