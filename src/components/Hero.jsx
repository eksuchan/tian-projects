import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi'

const socials = [
  { icon: <FiGithub />, href: 'https://github.com/yourusername' },
  { icon: <FiLinkedin />, href: 'https://linkedin.com/in/yourusername' },
  { icon: <FiTwitter />, href: 'https://twitter.com/yourusername' },
]

export default function Hero() {
  return (
    <section style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      position: 'relative', overflow: 'hidden', padding: '0 40px',
    }}>
      <div style={{
        position: 'absolute', top: '20%', left: '60%', width: 500, height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,106,247,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: '50%', left: '10%', width: 300, height: 300,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%', paddingTop: 80 }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ fontFamily: 'var(--mono)', color: 'var(--accent2)', fontSize: 14, letterSpacing: 3, marginBottom: 20 }}
        >
          Hi there, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ fontSize: 'clamp(40px, 8vw, 80px)', fontWeight: 700, lineHeight: 1.05, marginBottom: 12 }}
        >
          Christian D. Dela Cruz
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ fontSize: 'clamp(24px, 5vw, 52px)', fontWeight: 700, color: 'var(--muted)', marginBottom: 28 }}
        >
          Full Stack{' '}
          <span style={{ color: 'var(--accent2)', position: 'relative' }}>
            Web Developer
            <span style={{
              position: 'absolute', bottom: -4, left: 0, right: 0,
              height: 3, background: 'linear-gradient(90deg, var(--accent), var(--cyan))', borderRadius: 2,
            }} />
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ maxWidth: 520, color: 'var(--muted)', fontSize: 17, lineHeight: 1.8, marginBottom: 44 }}
        >
          I build exceptional digital experiences — from robust backends to pixel-perfect frontends.
          Passionate about clean code, scalable systems, and turning ideas into reality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}
        >
          <Link to="projects" smooth duration={600} offset={-70}>
            <button style={{
              background: 'linear-gradient(135deg, var(--accent), #5b4fcf)',
              color: '#fff', border: 'none', padding: '14px 32px', borderRadius: 10,
              fontSize: 15, fontWeight: 600, fontFamily: 'var(--font)', cursor: 'pointer',
              boxShadow: '0 4px 24px rgba(124,106,247,0.35)', transition: 'transform 0.2s, box-shadow 0.2s',
            }}
              onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 32px rgba(124,106,247,0.5)' }}
              onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 24px rgba(124,106,247,0.35)' }}
            >
              View My Work
            </button>
          </Link>
          <Link to="contact" smooth duration={600} offset={-70}>
            <button style={{
              background: 'transparent', color: 'var(--accent2)', border: '1px solid var(--accent)',
              padding: '14px 32px', borderRadius: 10, fontSize: 15, fontWeight: 600,
              fontFamily: 'var(--font)', cursor: 'pointer', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.target.style.background = 'rgba(124,106,247,0.1)' }}
              onMouseLeave={e => { e.target.style.background = 'transparent' }}
            >
              Contact Me
            </button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{ display: 'flex', gap: 20, marginTop: 48 }}
        >
          {socials.map((s, i) => (
            <a key={i} href={s.href} target="_blank" rel="noreferrer"
              style={{ color: 'var(--muted)', fontSize: 22, display: 'flex', transition: 'color 0.2s, transform 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent2)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              {s.icon}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}