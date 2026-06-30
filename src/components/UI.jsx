export function Logo({ t }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 36, height: 36, background: t.gradAccent, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>☕</div>
      <span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 20 }}>
        <span style={{ color: t.accent }}>Java</span>
        <span style={{ color: t.text }}>Verse</span>
      </span>
    </div>
  )
}

export function Badge({ label, color }) {
  return (
    <span style={{ background: `${color}22`, color, border: `1px solid ${color}44`, borderRadius: 20, padding: '2px 10px', fontSize: 11, fontWeight: 600 }}>
      {label}
    </span>
  )
}

export function TechTag({ tag, t }) {
  return (
    <span style={{ background: t.border, color: t.muted, borderRadius: 6, padding: '3px 8px', fontSize: 11 }}>
      {tag}
    </span>
  )
}

export function SectionTitle({ t, eyebrow, title, sub }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 56 }}>
      <span style={{ background: `${t.accent}22`, color: t.accent, borderRadius: 20, padding: '4px 14px', fontSize: 12, fontWeight: 600, letterSpacing: '0.08em' }}>
        {eyebrow}
      </span>
      <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700, margin: '16px 0 12px', color: t.text, lineHeight: 1.2 }}>
        {title}
      </h2>
      {sub && (
        <p style={{ color: t.muted, maxWidth: 540, margin: '0 auto', fontSize: 15, lineHeight: 1.7 }}>
          {sub}
        </p>
      )}
    </div>
  )
}
