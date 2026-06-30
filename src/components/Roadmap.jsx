import { useState } from 'react'
import { ROADMAP } from '../data'
import { TechTag, SectionTitle } from './UI'

export default function Roadmap({ t }) {
  const [open, setOpen] = useState(null)
  const [done, setDone] = useState(new Set([1, 2, 3]))

  const toggleDone = (id) => {
    const nd = new Set(done)
    nd.has(id) ? nd.delete(id) : nd.add(id)
    setDone(nd)
  }

  return (
    <section id="roadmap" style={{ background: t.bgCard, padding: '96px clamp(16px,4vw,48px)', borderTop: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <SectionTitle
          t={t}
          eyebrow="LEARNING PATH"
          title="Java Developer Roadmap"
          sub="A step-by-step path from Java basics to job-ready skills. Click any node to explore topics."
        />

        <div style={{ position: 'relative' }}>
          {/* Timeline spine */}
          <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, background: `linear-gradient(to bottom,${t.accent},${t.blue})`, transform: 'translateX(-50%)', zIndex: 0, borderRadius: 2 }} />

          {ROADMAP.map((node, i) => {
            const isLeft = i % 2 === 0
            const isDone = done.has(node.id)
            const isOpen = open === node.id

            return (
              <div key={node.id} style={{ display: 'flex', justifyContent: isLeft ? 'flex-start' : 'flex-end', marginBottom: 24, position: 'relative', zIndex: 1 }}>
                {/* Center dot */}
                <div
                  onClick={() => toggleDone(node.id)}
                  style={{ position: 'absolute', left: '50%', top: 20, transform: 'translateX(-50%)', width: 18, height: 18, borderRadius: '50%', background: isDone ? t.accent : t.bgCard, border: `2px solid ${isDone ? t.accent : t.border}`, cursor: 'pointer', zIndex: 2, boxShadow: isDone ? `0 0 12px ${t.accent}60` : 'none', transition: 'all 0.2s' }}
                />

                {/* Card */}
                <div
                  onClick={() => setOpen(isOpen ? null : node.id)}
                  style={{ width: '44%', background: t.bg, border: `1px solid ${isOpen ? t.accent : t.border}`, borderRadius: 12, padding: '16px 20px', cursor: 'pointer', boxShadow: isOpen ? `0 0 20px ${t.accent}20` : t.shadowCard, transition: 'all 0.2s' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontFamily: "'JetBrains Mono',monospace", color: t.accent, fontSize: 12 }}>#{String(node.id).padStart(2, '0')}</span>
                      <span style={{ color: t.text, fontWeight: 600, fontSize: 14 }}>{node.title}</span>
                    </div>
                    <span style={{ color: t.muted, fontSize: 12 }}>{isOpen ? '▲' : '▼'}</span>
                  </div>

                  {isOpen && (
                    <div style={{ marginTop: 12, borderTop: `1px solid ${t.border}`, paddingTop: 12 }}>
                      <p style={{ color: t.muted, fontSize: 13, margin: '0 0 12px', lineHeight: 1.6 }}>{node.desc}</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {node.topics.map(tp => <TechTag key={tp} tag={tp} t={t} />)}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: 16, color: t.muted, fontSize: 13 }}>
          ✓ Click the center dot to mark a topic complete · Click a card to expand details
        </div>
      </div>
    </section>
  )
}
