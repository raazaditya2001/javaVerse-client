import { SectionTitle } from './UI'

const milestones = [
  { y: '2024', e: 'Founded JavaVerse' },
  { y: '2025', e: '10K+ Developers' },
  { y: '2026', e: '100+ Projects & Blogs' },
]

export default function About({ t }) {
  return (
    <section id="about" style={{ background: t.bg, padding: '96px clamp(16px,4vw,48px)' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <SectionTitle t={t} eyebrow="ABOUT" title="Why JavaVerse?" />
        <div style={{ background: t.bgCard, borderRadius: 24, padding: '48px 40px', border: `1px solid ${t.border}`, boxShadow: t.shadow }}>
          <div style={{ width: 80, height: 80, borderRadius: 20, background: t.gradAccent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto 24px' }}>☕</div>
          <h3 style={{ color: t.text, fontSize: 20, fontWeight: 600, marginBottom: 16 }}>Our Mission</h3>
          <p style={{ color: t.muted, fontSize: 16, lineHeight: 1.8, maxWidth: 600, margin: '0 auto 40px' }}>
            Helping Java Developers Learn, Build, and Grow Without Paying for Expensive Courses. We believe every developer deserves world-class learning resources — completely free.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {milestones.map(m => (
              <div key={m.y} style={{ background: t.bg, borderRadius: 12, padding: 20, border: `1px solid ${t.border}` }}>
                <div style={{ color: t.accent, fontWeight: 700, fontFamily: "'Poppins',sans-serif", fontSize: 18, marginBottom: 4 }}>{m.y}</div>
                <div style={{ color: t.muted, fontSize: 13 }}>{m.e}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
