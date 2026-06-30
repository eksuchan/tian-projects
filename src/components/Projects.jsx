import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

const projects = [
  {
    title: 'E-Commerce Platform',
    desc: 'A full-stack e-commerce app with real-time inventory, Stripe payments, JWT auth, and an admin dashboard.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'], color: '#7c6af7', github: '#', live: '#',
  },
  {
    title: 'Task Management App',
    desc: 'Collaborative project management tool with real-time updates using WebSockets, drag-and-drop, and team workspaces.',
    tags: ['Next.js', 'PostgreSQL', 'Socket.io', 'Prisma'], color: '#22d3ee', github: '#', live: '#',
  },
  {
    title: 'AI Chat Interface',
    desc: 'A ChatGPT-like interface with streaming responses, conversation history, and multiple AI model support.',
    tags: ['React', 'Python', 'FastAPI', 'OpenAI'], color: '#a78bfa', github: '#', live: '#',
  },
  {
    title: 'DevBlog Platform',
    desc: 'A markdown-powered blog platform with SSG, syntax highlighting, SEO optimization, and CMS integration.',
    tags: ['Next.js', 'MDX', 'Tailwind', 'Vercel'], color: '#34d399', github: '#', live: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <motion.div
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.6 }}
      >
        <p className="section-label">What I've built</p>
        <h2 className="section-title">Featured <span>Projects</span></h2>
        <div className="section-line" />
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
        {projects.map((p, i) => (
          <motion.div key={i} className="glass"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            style={{ padding: '28px', position: 'relative', overflow: 'hidden', borderTop: `2px solid ${p.color}` }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 10,
                background: `${p.color}22`, border: `1px solid ${p.color}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
              }}>📦</div>
              <div style={{ display: 'flex', gap: 14 }}>
                {[{ icon: <FiGithub />, href: p.github }, { icon: <FiExternalLink />, href: p.live }].map((btn, j) => (
                  <a key={j} href={btn.href} target="_blank" rel="noreferrer"
                    style={{ color: 'var(--muted)', fontSize: 20, display: 'flex', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = p.color}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
                  >{btn.icon}</a>
                ))}
              </div>
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 10 }}>{p.title}</h3>
            <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.8, marginBottom: 20 }}>{p.desc}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {p.tags.map((tag, j) => (
                <span key={j} style={{
                  fontFamily: 'var(--mono)', fontSize: 11, color: p.color,
                  padding: '4px 10px', borderRadius: 5,
                  background: `${p.color}12`, border: `1px solid ${p.color}28`,
                }}>{tag}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}