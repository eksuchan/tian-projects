import { motion } from 'framer-motion'
import { FiCode, FiServer, FiDatabase, FiTool } from 'react-icons/fi'

const categories = [
  {
    icon: <FiCode size={22} />, title: 'Frontend', color: '#7c6af7',
    skills: ['React.js', 'HTML/CSS'],
  },
  {
    icon: <FiServer size={22} />, title: 'Backend', color: '#22d3ee',
    skills: ['Node.js', 'REST APIs'],
  },
  {
    icon: <FiDatabase size={22} />, title: 'Database', color: '#a78bfa',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    icon: <FiTool size={22} />, title: 'DevOps & Tools', color: '#34d399',
    skills: ['Git & GitHub', 'AWS', 'Vercel'],
  },
]

export default function Skills() {
  return (
    <section id="skills" style={{ background: 'var(--bg2)', padding: '100px 0' }}>
      <div className="section" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
        >
          <p className="section-label">What I work with</p>
          <h2 className="section-title">My <span>Skills</span></h2>
          <div className="section-line" />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
          {categories.map((cat, i) => (
            <motion.div key={i} className="glass"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              style={{ padding: '28px 24px', cursor: 'default' }}
            >
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: `${cat.color}22`, border: `1px solid ${cat.color}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: cat.color, marginBottom: 18,
              }}>
                {cat.icon}
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 18 }}>{cat.title}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {cat.skills.map((skill, j) => (
                  <span key={j} style={{
                    fontFamily: 'var(--mono)', fontSize: 12, padding: '5px 12px', borderRadius: 6,
                    background: `${cat.color}15`, border: `1px solid ${cat.color}30`, color: cat.color,
                  }}>{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}