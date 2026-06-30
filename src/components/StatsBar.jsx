import { useRef } from 'react'
import { STATS } from '../data'
import { useAnimatedCounter, useInView } from '../hooks'

function Counter({ target, suffix, t, inView }) {
  const val = useAnimatedCounter(target, inView)
  return (
    <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 800, background: t.gradAccent, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
      {val.toLocaleString()}{suffix}
    </span>
  )
}

export default function StatsBar({ t }) {
  const ref = useRef()
  const inView = useInView(ref)

  return (
    <section ref={ref} style={{ background: t.bgCard, borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '48px clamp(16px,4vw,48px)', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>
        {STATS.map(s => (
          <div key={s.label} style={{ textAlign: 'center' }}>
            <Counter target={s.val} suffix={s.suffix} t={t} inView={inView} />
            <div style={{ color: t.muted, fontSize: 14, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <style>{`@media(max-width:600px){section>div{grid-template-columns:repeat(2,1fr)!important}}`}</style>
    </section>
  )
}
