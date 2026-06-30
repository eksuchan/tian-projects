import { motion } from 'framer-motion'
import { useState } from 'react'
import { FiMail, FiSend, FiMapPin, FiLinkedin } from 'react-icons/fi'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', message: '' })
  }

  const inputStyle = {
    width: '100%', padding: '14px 18px',
    background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
    borderRadius: 10, color: 'var(--text)', fontSize: 15,
    fontFamily: 'var(--font)', outline: 'none', transition: 'border 0.2s',
  }

  return (
    <section id="contact" className="section">
      <motion.div
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.6 }}
      >
        <p className="section-label">Let's talk</p>
        <h2 className="section-title">Get In <span>Touch</span></h2>
        <div className="section-line" />
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 60, alignItems: 'start' }}>
        <motion.div
          initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
        >
          <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginBottom: 36, fontSize: 16 }}>
            I'm currently open to new opportunities — whether it's a full-time role,
            freelance project, or just a friendly chat about tech. My inbox is always open!
          </p>
          {[
            { icon: <FiMail />, label: 'Email', value: 'christiand.delacruz27@email.com', href: 'mailto:your@email.com' },
            { icon: <FiLinkedin />, label: 'LinkedIn', value: '/in/yourprofile', href: 'https://linkedin.com/in/yourprofile' },
            { icon: <FiMapPin />, label: 'Location', value: 'Cavite, Cavite City, Philippines', href: null },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 10,
                background: 'rgba(124,106,247,0.12)', border: '1px solid rgba(124,106,247,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--accent2)', fontSize: 18, flexShrink: 0,
              }}>{item.icon}</div>
              <div>
                <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 2 }}>{item.label}</p>
                {item.href
                  ? <a href={item.href} style={{ color: 'var(--text)', fontSize: 15, transition: 'color 0.2s' }}
                      onMouseEnter={e => e.target.style.color = 'var(--accent2)'}
                      onMouseLeave={e => e.target.style.color = 'var(--text)'}
                    >{item.value}</a>
                  : <span style={{ color: 'var(--text)', fontSize: 15 }}>{item.value}</span>
                }
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div className="glass"
          initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          style={{ padding: '36px' }}
        >
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              {[{ name: 'name', label: 'Name', placeholder: 'John Doe', type: 'text' },
                { name: 'email', label: 'Email', placeholder: 'john@email.com', type: 'email' }].map(f => (
                <div key={f.name}>
                  <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 8, fontFamily: 'var(--mono)' }}>
                    {f.label}
                  </label>
                  <input type={f.type} name={f.name} value={form[f.name]}
                    onChange={handleChange} required placeholder={f.placeholder}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 8, fontFamily: 'var(--mono)' }}>
                Message
              </label>
              <textarea name="message" value={form.message}
                onChange={handleChange} required rows={6}
                placeholder="Tell me about your project or opportunity..."
                style={{ ...inputStyle, resize: 'vertical', minHeight: 140 }}
                onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
            </div>
            <button type="submit" style={{
              width: '100%', padding: '14px',
              background: sent ? 'rgba(52,211,153,0.2)' : 'linear-gradient(135deg, var(--accent), #5b4fcf)',
              border: sent ? '1px solid rgba(52,211,153,0.4)' : 'none',
              borderRadius: 10, color: sent ? '#34d399' : '#fff',
              fontSize: 15, fontWeight: 600, fontFamily: 'var(--font)',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              transition: 'all 0.3s', boxShadow: sent ? 'none' : '0 4px 24px rgba(124,106,247,0.35)',
            }}>
              {sent ? '✅ Message Sent!' : <><FiSend /> Send Message</>}
            </button>
          </form>
        </motion.div>
      </div>

      <div style={{ textAlign: 'center', marginTop: 80, paddingTop: 40, borderTop: '1px solid var(--border)' }}>
        <p style={{ color: 'var(--muted)', fontSize: 14, fontFamily: 'var(--mono)' }}>
          Designed & Built by <span style={{ color: 'var(--accent2)' }}>Christian D. Dela Cruz</span> · {new Date().getFullYear()}
        </p>
      </div>
    </section>
  )
}