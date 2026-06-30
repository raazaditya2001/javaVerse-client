import { RESOURCES } from '../data'
import { Badge, SectionTitle } from './UI'

export default function Resources({ t }) {
  return (
    <section id="resources" style={{ background: t.bgCard, padding: '96px clamp(16px,4vw,48px)', borderTop: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionTitle
          t={t}
          eyebrow="FREE RESOURCES"
          title="Everything You Need to Grow"
          sub="Curated notes, cheat sheets, interview prep, and more — all free, all downloadable."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 24 }}>
          {RESOURCES.map((r, i) => (
            <div
              key={i}
              style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: 16, padding: 28, display: 'flex', flexDirection: 'column', gap: 12, boxShadow: t.shadowCard, transition: 'transform 0.2s,box-shadow 0.2s', cursor: 'pointer' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = t.shadow }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = t.shadowCard }}
            >
              <div style={{ fontSize: 32 }}>{r.icon}</div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <h3 style={{ color: t.text, fontSize: 16, fontWeight: 600, margin: 0 }}>{r.title}</h3>
                  <Badge label={r.tag} color={t.accent} />
                </div>
                <p style={{ color: t.muted, fontSize: 13, margin: 0, lineHeight: 1.5 }}>{r.desc}</p>
              </div>
              <button style={{ marginTop: 'auto', background: t.gradAccent, color: '#fff', border: 'none', borderRadius: 10, padding: '10px 0', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>⬇ Download Free</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
