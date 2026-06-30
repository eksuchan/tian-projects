import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'

const links = ['about', 'skills', 'projects', 'experience', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '18px 40px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? 'rgba(10,10,15,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(124,106,247,0.15)' : 'none',
      transition: 'all 0.35s ease',
    }}>
      <span style={{
        fontFamily: 'var(--mono)', fontSize: '18px', fontWeight: 500,
        color: 'var(--accent2)', letterSpacing: '1px',
      }}>
        &lt;Christian D. Dela Cruz /&gt;
      </span>

      <ul style={{ display: 'flex', gap: '36px', listStyle: 'none', alignItems: 'center' }}>
        {links.map(l => (
          <li key={l}>
            <Link
              to={l} smooth duration={600} offset={-70}
              style={{
                fontFamily: 'var(--mono)', fontSize: '13px',
                color: 'var(--muted)', cursor: 'pointer',
                textTransform: 'capitalize', letterSpacing: '1px',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--accent2)'}
              onMouseLeave={e => e.target.style.color = 'var(--muted)'}
            >
              {l}
            </Link>
          </li>
        ))}
        <li>
          <a href="/resume.pdf" target="_blank"
            style={{
              fontFamily: 'var(--mono)', fontSize: '13px',
              color: 'var(--accent2)', border: '1px solid var(--accent)',
              padding: '8px 18px', borderRadius: '8px', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.target.style.background = 'var(--accent)'; e.target.style.color = '#fff' }}
            onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--accent2)' }}
          >
            Resume
          </a>
        </li>
      </ul>
    </nav>
  )
}