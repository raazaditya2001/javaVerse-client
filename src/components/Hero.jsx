export default function Hero({ t }) {
  const features = ['100+ Java Projects', 'Expert Roadmaps', 'Daily Blogs', 'Interview Prep', 'Free Resources']

  return (
    <section id="home" style={{ background: t.gradHero, minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 80, position: 'relative', overflow: 'hidden' }}>
      {/* BG blur circles */}
      {[
        { size: 500, x: -100, y: -100, opacity: 0.06 },
        { size: 400, x: '60%', y: '10%', opacity: 0.05 },
        { size: 300, x: '20%', y: '60%', opacity: 0.04 },
      ].map((c, i) => (
        <div key={i} style={{ position: 'absolute', width: c.size, height: c.size, left: c.x, top: c.y, borderRadius: '50%', background: t.gradAccent, filter: 'blur(80px)', opacity: c.opacity, pointerEvents: 'none' }} />
      ))}

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '80px clamp(16px,4vw,48px)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center', width: '100%' }}>
        {/* Left: copy */}
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: `${t.accent}15`, border: `1px solid ${t.accent}30`, borderRadius: 20, padding: '6px 16px', marginBottom: 24 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: t.accent, boxShadow: `0 0 8px ${t.accent}` }} />
            <span style={{ color: t.accent, fontSize: 13, fontWeight: 500 }}>Free Platform for Java Developers</span>
          </div>

          <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 'clamp(2rem,4.5vw,3.4rem)', fontWeight: 800, lineHeight: 1.15, color: t.text, margin: '0 0 24px' }}>
            Master Java Development{' '}
            <span style={{ background: t.gradAccent, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              From Beginner To Professional
            </span>
          </h1>

          <p style={{ color: t.muted, fontSize: 16, lineHeight: 1.8, marginBottom: 36, maxWidth: 480 }}>
            Learn Java, Build Real Projects, Follow Industry Roadmaps, and Track Your Growth Journey —{' '}
            <strong style={{ color: t.text }}>Completely Free.</strong>
          </p>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 48 }}>
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              style={{ background: t.gradAccent, color: '#fff', border: 'none', borderRadius: 12, padding: '14px 28px', fontSize: 15, fontWeight: 600, cursor: 'pointer', boxShadow: `0 4px 20px ${t.accent}40` }}
            >
              🚀 Explore Projects
            </button>
            <button
              onClick={() => document.getElementById('roadmap')?.scrollIntoView({ behavior: 'smooth' })}
              style={{ background: 'transparent', color: t.text, border: `1.5px solid ${t.border}`, borderRadius: 12, padding: '14px 28px', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}
            >
              📚 Start Learning
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {features.map(f => (
              <span key={f} style={{ display: 'flex', alignItems: 'center', gap: 6, color: t.muted, fontSize: 13 }}>
                <span style={{ color: t.accent }}>✓</span>{f}
              </span>
            ))}
          </div>
        </div>

        {/* Right: floating code card */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ background: t.bgCard, borderRadius: 20, border: `1px solid ${t.border}`, padding: 24, width: '100%', maxWidth: 420, boxShadow: t.shadow }}>
            <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
              {['#FF5F56', '#FFBD2E', '#27C93F'].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />)}
              <span style={{ color: t.muted, fontSize: 12, marginLeft: 8 }}>HelloJava.java</span>
            </div>
            <pre style={{ margin: 0, fontFamily: "'JetBrains Mono',monospace", fontSize: 13, lineHeight: 1.7, color: t.text, overflowX: 'auto' }}>
              <code>
                <span style={{ color: '#94A3B8' }}>{'// Welcome to JavaVerse 🚀'}</span>{'\n'}
                <span style={{ color: '#60A5FA' }}>{'public class'}</span>{' '}
                <span style={{ color: '#F97316' }}>HelloJava</span>{' {\n'}
                {'  '}<span style={{ color: '#60A5FA' }}>{'public static void'}</span>{' '}
                <span style={{ color: '#A78BFA' }}>main</span>{'(String[] args) {\n'}
                {'    '}<span style={{ color: '#60A5FA' }}>String</span>{' role = '}
                <span style={{ color: '#4ADE80' }}>{'"Java Developer"'}</span>{';\n'}
                {'    '}<span style={{ color: '#F8FAFC' }}>{'System.out.println('}</span>{'\n'}
                {'      '}<span style={{ color: '#4ADE80' }}>{'"Welcome, "'}</span>{' + role);\n'}
                {'  }\n}'}
              </code>
            </pre>
            <div style={{ marginTop: 16, padding: '10px 14px', background: `${t.accent}15`, borderRadius: 10, border: `1px solid ${t.accent}25` }}>
              <span style={{ color: t.accent, fontSize: 13 }}>▶ Output: </span>
              <span style={{ color: t.text, fontSize: 13 }}>Welcome, Java Developer</span>
            </div>
          </div>

          {/* Floating badges */}
          {[
            { text: '☕ Java 21 LTS', top: -20, right: -10 },
            { text: '🌱 Spring Boot 3', bottom: -10, left: -10 },
            { text: '⚡ Fast Learning', top: '40%', right: -30 },
          ].map((b, i) => (
            <div key={i} style={{ position: 'absolute', top: b.top, bottom: b.bottom, left: b.left, right: b.right, background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 10, padding: '8px 14px', fontSize: 12, fontWeight: 600, color: t.text, whiteSpace: 'nowrap', boxShadow: t.shadowCard, zIndex: 2 }}>
              {b.text}
            </div>
          ))}
        </div>
      </div>

      <style>{`@media(max-width:900px){#home>div{grid-template-columns:1fr!important}#home>div>div:last-child{display:none}}`}</style>
    </section>
  )
}
