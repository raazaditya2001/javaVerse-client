import { useState, useEffect } from 'react'
import { Logo } from './UI'

export default function Navbar({ t, theme, setTheme, active, setActive }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  // useEffect(() => {
  //   const h = () => setScrolled(window.scrollY > 20)
  //   window.addEventListener('scroll', h)
  //   return () => window.removeEventListener('scroll', h)
  // }, [])

  const items = ['Home', 'Roadmap', 'Projects', 'Blogs', 'Resources', 'About']

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled
        ? (theme === 'dark' ? 'rgba(10,12,20,0.95)' : 'rgba(248,250,252,0.95)')
        : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? `1px solid ${t.border}` : 'none',
      transition: 'all 0.3s',
      padding: '0 clamp(16px,4vw,48px)',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        <Logo t={t} />

        {/* Desktop menu */}
        <div className="desktop-nav" style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          {items.map(item => (
            <button
              key={item}
              onClick={() => {
                setActive(item)
                document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
              }}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '6px 14px', borderRadius: 8, fontSize: 14, fontWeight: 500,
                color: active === item ? t.accent : t.muted,
                transition: 'all 0.2s',
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 10, width: 38, height: 38, cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.text }}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            style={{ background: t.gradAccent, color: '#fff', border: 'none', borderRadius: 10, padding: '8px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6 }}
          >
            ⭐ GitHub
          </a>
        </div>
      </div>
    </nav>
  )
}
