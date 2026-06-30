import { useState } from 'react'
import { PROJECTS } from '../data'
import { Badge, TechTag, SectionTitle } from './UI'

const levelColor = { Beginner: '#22C55E', Intermediate: '#F59E0B', Advanced: '#EF4444' }

export default function Projects({ t }) {
  const [filter, setFilter] = useState('All')
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced']
  const shown = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.level === filter)

  return (
    <section id="projects" style={{ background: t.bg, padding: '96px clamp(16px,4vw,48px)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionTitle
          t={t}
          eyebrow="JAVA PROJECTS"
          title="Build Real-World Projects"
          sub="From beginner CRUD apps to advanced microservices — every project comes with code, explanation, and GitHub repo."
        />

        {/* Filter buttons */}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
          {levels.map(l => (
            <button
              key={l}
              onClick={() => setFilter(l)}
              style={{ background: filter === l ? t.gradAccent : t.bgCard, color: filter === l ? '#fff' : t.muted, border: `1px solid ${filter === l ? 'transparent' : t.border}`, borderRadius: 10, padding: '8px 20px', cursor: 'pointer', fontSize: 14, fontWeight: 500, transition: 'all 0.2s' }}
            >
              {l}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 24 }}>
          {shown.map(p => (
            <div
              key={p.id}
              style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, overflow: 'hidden', boxShadow: t.shadowCard, transition: 'transform 0.2s,box-shadow 0.2s', cursor: 'pointer' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = t.shadow }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = t.shadowCard }}
            >
              <div style={{ height: 6, background: p.color }} />
              <div style={{ padding: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <h3 style={{ color: t.text, fontSize: 16, fontWeight: 600, margin: 0, flex: 1, paddingRight: 8 }}>{p.name}</h3>
                  <Badge label={p.level} color={levelColor[p.level]} />
                </div>
                <p style={{ color: t.muted, fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>{p.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                  {p.tech.map(tag => <TechTag key={tag} tag={tag} t={t} />)}
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button style={{ flex: 1, background: t.gradAccent, color: '#fff', border: 'none', borderRadius: 8, padding: '8px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>View Details</button>
                  <button style={{ background: t.bg, color: t.text, border: `1px solid ${t.border}`, borderRadius: 8, padding: '8px 14px', fontSize: 13, cursor: 'pointer' }}>⭐ GitHub</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
