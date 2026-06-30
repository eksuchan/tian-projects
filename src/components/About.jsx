import { motion } from 'framer-motion'

const stats = [
  { num: '2+', label: 'Years Experience' },
  { num: '5', label: 'Projects Built' },
  { num: '10+', label: 'Happy Clients' },
  { num: '5+', label: 'Tech Stacks' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <motion.div
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.6 }}
      >
        <p className="section-label">Get to know me</p>
        <h2 className="section-title">About <span>Me</span></h2>
        <div className="section-line" />
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
          style={{ position: 'relative' }}
        >
          <div style={{
            width: '100%', aspectRatio: '1', maxWidth: 380,
            background: 'linear-gradient(135deg, var(--bg3) 0%, rgba(124,106,247,0.15) 100%)',
            border: '1px solid var(--border)', borderRadius: 20,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative', overflow: 'hidden',
          }}>
            <span style={{ fontSize: 80 }}>👨‍💻</span>
            <div style={{
              position: 'absolute', bottom: 0, right: 0, width: 100, height: 100,
              background: 'linear-gradient(135deg, transparent, rgba(124,106,247,0.3))',
              borderTopLeftRadius: 60,
            }} />
          </div>
          <div style={{
            position: 'absolute', bottom: -16, right: -16,
            background: 'var(--bg3)', border: '1px solid var(--border)',
            borderRadius: 12, padding: '12px 20px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          }}>
            <span style={{ fontFamily: 'var(--mono)', color: 'var(--accent2)', fontSize: 13 }}>
              ✅ Available for work
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.9, marginBottom: 20 }}>
            Hey! I'm a passionate <strong style={{ color: 'var(--text)' }}>Full Stack Developer</strong> who loves
            building scalable web applications. I specialize in crafting seamless user experiences
            backed by solid, efficient server-side logic.
          </p>
          <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.9, marginBottom: 36 }}>
            When I'm not coding, I'm exploring new technologies, contributing to open source,
            or leveling up on system design. I believe great software is built at the intersection
            of <strong style={{ color: 'var(--accent2)' }}>clean architecture</strong> and{' '}
            <strong style={{ color: 'var(--cyan)' }}>beautiful UI.</strong>
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {stats.map((s, i) => (
              <div key={i} className="glass" style={{ padding: '20px 24px' }}>
                <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--accent2)', marginBottom: 4 }}>{s.num}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}