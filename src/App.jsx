import { useState, useEffect } from 'react'
import { THEMES } from './styles/theme'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsBar from './components/StatsBar'
import Projects from './components/Projects'
import Roadmap from './components/Roadmap'
import Blogs from './components/Blogs'
import Resources from './components/Resources'
import SkillGrowth from './components/SkillGrowth'
import Community from './components/Community'
import About from './components/About'
import Footer from './components/Footer'

export default function App() {
  const [theme, setTheme] = useState('dark')
  const [active, setActive] = useState('Home')
  const t = THEMES[theme]

  useEffect(() => {
    document.body.style.background = t.bg
    document.body.style.margin = '0'
  }, [t])

  return (
    <div style={{ minHeight: '100vh', background: t.bg, color: t.text }}>
      <Navbar t={t} theme={theme} setTheme={setTheme} active={active} setActive={setActive} />
      <Hero t={t} />
      <StatsBar t={t} />
      <Projects t={t} />
      <Roadmap t={t} />
      <Blogs t={t} />
      <Resources t={t} />
      <SkillGrowth t={t} />
      <Community t={t} />
      <About t={t} />
      <Footer t={t} />
    </div>
  )
}
