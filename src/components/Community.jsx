import { SectionTitle } from './UI'

const cards = [
  { icon: '💬', title: 'Discord Community', desc: 'Join 5,000+ Java developers. Ask questions, share projects, and find mentors.', btn: 'Join Discord', color: '#5865F2' },
  { icon: '⭐', title: 'GitHub Community', desc: 'Contribute to open-source Java projects. Star repos, submit PRs, and collaborate.', btn: 'View GitHub', color: '#F97316' },
  { icon: '🤝', title: 'Contribution Guide', desc: 'Write blogs, add projects, or improve docs. Every contribution counts.', btn: 'Start Contributing', color: '#22C55E' },
]

export default function Community({ t }) {
  return (
    <section style={{ background: t.bgCard, padding: '96px clamp(16px,4vw,48px)', borderTop: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionTitle
          t={t}
          eyebrow="COMMUNITY"
          title="Learn Together, Grow Together"
          sub="Join a community of passionate Java developers who are building, shipping, and growing together."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
          {cards.map(c => (
            <div
              key={c.title}
              style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: 20, padding: 32, textAlign: 'center', boxShadow: t.shadowCard, transition: 'transform 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ width: 64, height: 64, borderRadius: 16, background: `${c.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, margin: '0 auto 20px' }}>{c.icon}</div>
              <h3 style={{ color: t.text, fontSize: 18, fontWeight: 600, marginBottom: 12 }}>{c.title}</h3>
              <p style={{ color: t.muted, fontSize: 14, lineHeight: 1.6, marginBottom: 24 }}>{c.desc}</p>
              <button style={{ background: c.color, color: '#fff', border: 'none', borderRadius: 10, padding: '10px 24px', fontSize: 14, fontWeight: 600, cursor: 'pointer', width: '100%' }}>{c.btn}</button>
            </div>
          ))}
        </div>
        <style>{`@media(max-width:768px){section>div>div{grid-template-columns:1fr!important}}`}</style>
      </div>
    </section>
  )
}
