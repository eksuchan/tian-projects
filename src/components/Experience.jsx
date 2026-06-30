import { motion } from 'framer-motion'
import { FiBriefcase } from 'react-icons/fi'

const experiences = [
  {
    role: 'Senior Full Stack Developer', company: 'Tech Company Inc.', period: '2023 – Present',
    desc: 'Led development of microservices architecture serving 100k+ users. Built real-time dashboards with React and WebSockets. Mentored junior developers and conducted code reviews.',
    tags: ['React', 'Node.js', 'AWS', 'Docker'],
  },
  {
    role: 'Full Stack Developer', company: 'Startup Studio', period: '2022 – 2023',
    desc: 'Built 3 SaaS products from scratch. Designed RESTful APIs, integrated third-party services (Stripe, Twilio, SendGrid), and deployed on cloud infrastructure.',
    tags: ['Next.js', 'PostgreSQL', 'Redis', 'Stripe'],
  },
  {
    role: 'Frontend Developer', company: 'Digital Agency', period: '2021 – 2022',
    desc: 'Developed responsive web applications for 15+ clients. Improved site performance by 40% through code splitting, lazy loading, and image optimization.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Figma'],
  },
  {
    role: 'Junior Web Developer', company: 'Freelance', period: '2020 – 2021',
    desc: 'Delivered 10+ client projects including e-commerce sites, landing pages, and dashboards. Built strong foundation in HTML, CSS, JavaScript, and PHP.',
    tags: ['HTML/CSS', 'JavaScript', 'PHP', 'WordPress'],
  },
]

export default function Experience() {
  return (
    <section id="experience" style={{ background: 'var(--bg2)', padding: '100px 0' }}>
      <div className="section" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
        >
          <p className="section-label">Where I've worked</p>
          <h2 className="section-title">Work <span>Experience</span></h2>
          <div className="section-line" />
        </motion.div>

        <div style={{ position: 'relative', paddingLeft: 40 }}>
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0, width: 2,
            background: 'linear-gradient(180deg, var(--accent), var(--cyan), transparent)', borderRadius: 1,
          }} />
          {experiences.map((exp, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ position: 'relative', marginBottom: 40 }}
            >
              <div style={{
                position: 'absolute', left: -49, top: 24,
                width: 18, height: 18, borderRadius: '50%',
                background: 'var(--bg)', border: '2px solid var(--accent)',
                boxShadow: '0 0 12px rgba(124,106,247,0.5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)' }} />
              </div>
              <div className="glass" style={{ padding: '28px 32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 600 }}>{exp.role}</h3>
                  <span style={{
                    fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--accent2)',
                    background: 'rgba(124,106,247,0.1)', border: '1px solid rgba(124,106,247,0.2)',
                    padding: '4px 12px', borderRadius: 6,
                  }}>{exp.period}</span>
                </div>
                <p style={{ color: 'var(--accent2)', fontSize: 14, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <FiBriefcase size={13} /> {exp.company}
                </p>
                <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.8, marginBottom: 16 }}>{exp.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {exp.tags.map((tag, j) => (
                    <span key={j} style={{
                      fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--cyan)',
                      padding: '4px 10px', borderRadius: 5,
                      background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.2)',
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}