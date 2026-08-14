import { useEffect, useState } from 'react'
import { siteContent } from '../data/content'

const navItems = [
  { label: 'Home', cn: '首页', href: '#hero', key: 'hero' },
  { label: 'About', cn: '关于', href: '#about', key: 'about' },
  { label: 'Projects', cn: '项目', href: '#projects', key: 'projects' },
  { label: 'Contact', cn: '联系', href: '#contact', key: 'contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const sections = navItems.map((n) => document.querySelector(n.href) as HTMLElement | null).filter(Boolean) as HTMLElement[]
    const handler = () => {
      const y = window.scrollY + window.innerHeight * 0.35
      let current = sections[0]?.id ?? 'hero'
      for (const s of sections) {
        if (s.offsetTop <= y) current = s.id
      }
      setActive(current)
    }
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <a
          href="#hero"
          className="navbar__logo"
          onClick={(e) => {
            e.preventDefault()
            scrollTo('#hero')
          }}
        >
          <span className="navbar__logo-mark">YB</span>
          <span className="navbar__logo-text">{siteContent.nameEn}</span>
        </a>

        <ul className="navbar__nav" role="navigation" aria-label="Primary">
          {navItems.map((item, i) => (
            <li key={item.key} className="navbar__nav-item">
              <a
                href={item.href}
                className={`navbar__link ${active === item.key ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo(item.href)
                }}
                aria-current={active === item.key ? 'page' : undefined}
              >
                <span className="navbar__link-en">{item.label}</span>
                <span className="navbar__link-cn">{item.cn}</span>
              </a>
              {i < navItems.length - 1 && <span className="navbar__nav-dot" aria-hidden="true" />}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}