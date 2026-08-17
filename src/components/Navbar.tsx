import { useEffect, useState, useRef } from 'react'
import { siteContent } from '../data/content'

const navItems = [
  { label: 'Home', cn: '首页', href: '#hero', key: 'hero' },
  { label: 'About', cn: '关于', href: '#about', key: 'about' },
  { label: 'Projects', cn: '项目', href: '#projects', key: 'projects' },
  { label: 'Contact', cn: '联系', href: '#contact', key: 'contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('hero')
  const [menuOpen, setMenuOpen] = useState(false)
  const drawerRef = useRef<HTMLDivElement>(null)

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

  // 打开抽屉时锁定 body 滚动，关闭时恢复
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // 点击遮罩或 ESC 关闭抽屉
  useEffect(() => {
    if (!menuOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [menuOpen])

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <nav className="navbar" role="navigation" aria-label="Primary">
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

          {/* Desktop nav links */}
          <ul className="navbar__nav" aria-label="Desktop navigation">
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

          {/* Mobile hamburger button */}
          <button
            className="navbar__hamburger"
            onClick={() => setMenuOpen(true)}
            aria-label="打开导航菜单"
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
          >
            <span className="navbar__hamburger-bar" />
            <span className="navbar__hamburger-bar" />
            <span className="navbar__hamburger-bar" />
          </button>
        </div>
      </nav>

      {/* Mobile drawer overlay */}
      {menuOpen && (
        <div
          className="navbar__drawer-overlay"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile drawer panel */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        className={`navbar__drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="navbar__drawer-header">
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
          <button
            className="navbar__drawer-close"
            onClick={() => setMenuOpen(false)}
            aria-label="关闭导航菜单"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <ul className="navbar__drawer-nav" role="menu">
          {navItems.map((item) => (
            <li key={item.key} role="none">
              <a
                href={item.href}
                className={`navbar__drawer-link ${active === item.key ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo(item.href)
                }}
                role="menuitem"
                aria-current={active === item.key ? 'page' : undefined}
              >
                <span className="navbar__drawer-link-en">{item.label}</span>
                <span className="navbar__drawer-link-cn">{item.cn}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}