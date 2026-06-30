import { Logo } from './UI'

const footerCols = [
  { title: 'Quick Links', links: ['Home', 'Roadmap', 'Projects', 'Blogs', 'Resources'] },
  { title: 'Resources', links: ['Java Notes', 'Interview Q&A', 'Cheat Sheets', 'Roadmap PDF', 'Challenges'] },
  { title: 'Community', links: ['Discord', 'GitHub', 'Contribute', 'Newsletter', 'About'] },
]

const socials = ['GitHub', 'LinkedIn', 'Twitter', 'Email']

export default function Footer({ t }) {
  return (
    <footer style={{ background: t.bgCard, borderTop: `1px solid ${t.border}`, padding: '64px clamp(16px,4vw,48px) 32px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
          <div>
            <Logo t={t} />
            <p style={{ color: t.muted, fontSize: 14, lineHeight: 1.7, marginTop: 16, maxWidth: 280 }}>
              Free Java learning platform. Learn, build, and grow from beginner to professional — no paid courses needed.
            </p>
          </div>
          {footerCols.map(col => (
            <div key={col.title}>
              <h4 style={{ color: t.text, fontWeight: 600, fontSize: 15, marginBottom: 20 }}>{col.title}</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map(l => (
                  <a
                    key={l}
                    href="#"
                    style={{ color: t.muted, textDecoration: 'none', fontSize: 14, transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = t.accent}
                    onMouseLeave={e => e.target.style.color = t.muted}
                  >
                    {l}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ borderTop: `1px solid ${t.border}`, paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <span style={{ color: t.muted, fontSize: 13 }}>© 2026 JavaVerse. Built with ☕ for Java Developers.</span>
          <div style={{ display: 'flex', gap: 16 }}>
            {socials.map(s => (
              <a
                key={s}
                href="#"
                style={{ color: t.muted, fontSize: 13, textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = t.accent}
                onMouseLeave={e => e.target.style.color = t.muted}
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
