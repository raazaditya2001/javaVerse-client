import { useState } from 'react'
import { BLOGS } from '../data'
import { Badge, SectionTitle } from './UI'

const catColor = {
  Java: '#F97316',
  'Spring Boot': '#22C55E',
  DSA: '#8B5CF6',
  'Career Growth': '#06B6D4',
  Interview: '#F59E0B',
  AWS: '#EF4444',
}

const catIcon = {
  Java: '☕',
  'Spring Boot': '🌱',
  DSA: '🧩',
  'Career Growth': '🚀',
  Interview: '🎯',
}

export default function Blogs({ t }) {
  const [filter, setFilter] = useState('All')
  const cats = ['All', 'Java', 'Spring Boot', 'DSA', 'Career Growth', 'Interview']
  const shown = filter === 'All' ? BLOGS : BLOGS.filter(b => b.cat === filter)

  return (
    <section id="blogs" style={{ background: t.bg, padding: '96px clamp(16px,4vw,48px)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionTitle
          t={t}
          eyebrow="DAILY BLOGS"
          title="Learn From Real Developers"
          sub="Articles written by practitioners — no fluff, no beginner filler. Just things that actually matter."
        />

        {/* Filter */}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
          {cats.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              style={{ background: filter === c ? t.gradAccent : t.bgCard, color: filter === c ? '#fff' : t.muted, border: `1px solid ${filter === c ? 'transparent' : t.border}`, borderRadius: 10, padding: '8px 20px', cursor: 'pointer', fontSize: 14, fontWeight: 500 }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(340px,1fr))', gap: 24 }}>
          {shown.map(b => (
            <div
              key={b.id}
              style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, overflow: 'hidden', boxShadow: t.shadowCard, cursor: 'pointer', transition: 'transform 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ height: 160, background: `linear-gradient(135deg,${catColor[b.cat] || t.accent}33,${t.blue}33)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>
                {catIcon[b.cat] || '📝'}
              </div>
              <div style={{ padding: 24 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
                  <Badge label={b.cat} color={catColor[b.cat] || t.accent} />
                  <span style={{ color: t.muted, fontSize: 12 }}>{b.date}</span>
                  <span style={{ color: t.muted, fontSize: 12 }}>· {b.time} read</span>
                </div>
                <h3 style={{ color: t.text, fontSize: 16, fontWeight: 600, margin: '0 0 10px', lineHeight: 1.4 }}>{b.title}</h3>
                <p style={{ color: t.muted, fontSize: 13, lineHeight: 1.6, margin: '0 0 16px' }}>{b.preview}</p>
                <button style={{ color: t.accent, background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600, padding: 0 }}>Read More →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
