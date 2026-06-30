import { useRef } from 'react'
import { SectionTitle } from './UI'
import { useInView } from '../hooks'

const statCards = [
  { icon: '🏗️', label: 'Projects Built', val: '12' },
  { icon: '📝', label: 'Blogs Written', val: '8' },
  { icon: '🧩', label: 'DSA Solved', val: '145' },
  { icon: '🔥', label: 'Day Streak', val: '23' },
]

export default function SkillGrowth({ t }) {
  const ref = useRef()
  const inView = useInView(ref)

  const skills = [
    { label: 'Java Core', pct: 85, color: t.accent },
    { label: 'Spring Boot', pct: 72, color: '#1D4ED8' },
    { label: 'DSA', pct: 60, color: '#8B5CF6' },
    { label: 'System Design', pct: 45, color: '#22C55E' },
    { label: 'DevOps', pct: 30, color: '#F59E0B' },
  ]

  return (
    <section style={{ background: t.bg, padding: '96px clamp(16px,4vw,48px)' }} ref={ref}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionTitle
          t={t}
          eyebrow="SKILL GROWTH"
          title="Track Your Developer Journey"
          sub="Visualize your progress across Java, Spring Boot, DSA, and more."
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
          {/* Progress bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {skills.map(s => (
              <div key={s.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ color: t.text, fontSize: 14, fontWeight: 500 }}>{s.label}</span>
                  <span style={{ color: t.muted, fontSize: 13 }}>{inView ? s.pct : 0}%</span>
                </div>
                <div style={{ height: 8, background: t.border, borderRadius: 20, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${inView ? s.pct : 0}%`, background: s.color, borderRadius: 20, transition: 'width 1.2s ease', boxShadow: `0 0 8px ${s.color}60` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Stat mini-cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {statCards.map(s => (
              <div key={s.label} style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24, textAlign: 'center' }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
                <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 28, fontWeight: 700, background: t.gradAccent, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.val}</div>
                <div style={{ color: t.muted, fontSize: 13, marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
