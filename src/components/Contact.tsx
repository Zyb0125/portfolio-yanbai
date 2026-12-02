import { useState } from 'react'
import { siteContent } from '../data/content'
import BorderGlow from './BorderGlow'
import ShinyText from './ShinyText'
import ScrollReveal from './ScrollReveal'

export default function Contact() {
  const { contact } = siteContent
  const [showToast, setShowToast] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setShowToast(true)
      setTimeout(() => setShowToast(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="contact__bg" aria-hidden="true">
        <div className="contact__orb contact__orb--1" />
        <div className="contact__orb contact__orb--2" />
      </div>

      <div className="container contact__inner">
        <ScrollReveal>
          <ShinyText
            text="Contact"
            speed={2}
            delay={0}
            color="#60a5fa"
            shineColor="#93c5fd"
            spread={90}
            direction="right"
            className="section-label"
          />
          <h2 className="contact__title">
            {contact.headline}
            <br />
            <span className="contact__title-accent">{contact.headlineAccent}</span>
          </h2>
          <p className="contact__desc">{contact.description}</p>

          <ScrollReveal staggerIndex={1}>
            <div className="contact__meta">
              <div className="contact__meta-item">
                <span className="contact__meta-label">Base</span>
                <span className="contact__meta-value">北京</span>
              </div>
              <div className="contact__meta-item">
                <span className="contact__meta-label">Focus</span>
                <span className="contact__meta-value">数据大屏 / B端中后台 UX</span>
              </div>
              <div className="contact__meta-item">
                <span className="contact__meta-label">Status</span>
                <span className="contact__meta-value">可到岗时间面议</span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal staggerIndex={1}>
            <BorderGlow
              className="contact__email-wrap"
              backgroundColor="#0e0e12"
              borderRadius={100}
              glowRadius={22}
              glowIntensity={1.1}
              edgeSensitivity={25}
              coneSpread={30}
              glowColor="210 95% 72%"
              colors={['#7dd3fc', '#a78bfa', '#22d3ee']}
            >
              <div className="contact__email-row">
                <a href={`mailto:${contact.email}`} className="contact__email">
                  {contact.email}
                </a>
                <button
                  className="contact__copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="复制邮箱地址"
                  type="button"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                </button>
              </div>
            </BorderGlow>
          </ScrollReveal>

          {showToast && (
            <div className="contact__toast">已复制邮箱</div>
          )}

          <ScrollReveal staggerIndex={2}>
            <div className="contact__social">
              {contact.social.map((link) => (
                <BorderGlow
                  key={link.label}
                  className="contact__social-wrap"
                  backgroundColor="#0e0e12"
                  borderRadius={100}
                  glowRadius={14}
                  glowIntensity={0.8}
                  edgeSensitivity={32}
                  coneSpread={24}
                  glowColor="200 90% 70%"
                  colors={['#7dd3fc', '#a78bfa', '#22d3ee']}
                >
                  <a
                    href={link.href}
                    className="contact__social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                </BorderGlow>
              ))}
            </div>
          </ScrollReveal>
        </ScrollReveal>

        <footer className="contact__footer">
          <span>© {new Date().getFullYear()} {siteContent.name}</span>
          <span className="contact__footer-divider">·</span>
          <span>Designed & Built with React</span>
        </footer>
      </div>
    </section>
  )
}