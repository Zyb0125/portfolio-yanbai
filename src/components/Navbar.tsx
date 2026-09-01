import { useEffect, useState, useRef } from 'react'
import { siteContent } from '../data/content'
import styles from './Navbar.module.css'

const navItems = [
  { label: 'Home', cn: '首页', href: '#hero', key: 'hero' },
  { label: 'About', cn: '关于', href: '#about', key: 'about' },
  { label: 'Projects', cn: '项目', href: '#projects', key: 'projects' },
  { label: 'Contact', cn: '联系', href: '#contact', key: 'contact' },
]

const SCROLL_THRESHOLD = 24

export default function Navbar() {
  const [active, setActive] = useState('hero')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // 始终保持最新 state 的 ref，绕过空依赖 useEffect 的闭包陷阱
  const activeRef = useRef(active)
  const scrolledRef = useRef(scrolled)

  useEffect(() => { activeRef.current = active }, [active])
  useEffect(() => { scrolledRef.current = scrolled }, [scrolled])

  const drawerRef = useRef<HTMLDivElement>(null)

  // ── 滚动监听：只挂载一次，不依赖 [active, scrolled] ──────────────────
  useEffect(() => {
    const sections = navItems
      .map((n) => document.querySelector(n.href) as HTMLElement | null)
      .filter(Boolean) as HTMLElement[]

    let ticking = false

    const update = () => {
      const y = window.scrollY

      // scrolled 状态：向下滚 > 24px 启用磨砂收缩样式
      const shouldScroll = y > SCROLL_THRESHOLD
      if (shouldScroll !== scrolledRef.current) {
        scrolledRef.current = shouldScroll
        setScrolled(shouldScroll)
      }

      // 边界判断：距顶部 ≤ 20px 时强制高亮回第一个 section
      if (y <= 20) {
        if (activeRef.current !== sections[0]?.id) {
          activeRef.current = sections[0]?.id ?? 'hero'
          setActive(sections[0]?.id ?? 'hero')
        }
      } else {
        // 活动 section 高亮：根据滚动位置探测
        const probeY = y + window.innerHeight * 0.35
        let current = sections[0]?.id ?? 'hero'
        for (const s of sections) {
          if (s.offsetTop <= probeY) current = s.id
        }
        if (current !== activeRef.current) {
          activeRef.current = current
          setActive(current)
        }
      }

      ticking = false
    }

    const handler = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(update)
    }

    update() // 初始化一次，保证首屏状态正确
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, []) // 空依赖：监听器只创建一次，ref 保证读取最新 state

  // ── body 滚动锁 ───────────────────────────────────────────────────
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // ── ESC 关闭抽屉 ─────────────────────────────────────────────────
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

  // ── class 组合 ───────────────────────────────────────────────────
  const navClass = scrolled
    ? `${styles.navbar} ${styles.navbarScrolled}`
    : `${styles.navbar} ${styles.navbarTop}`

  const innerClass = scrolled
    ? `${styles.inner} ${styles.innerScrolled}`
    : styles.inner

  return (
    <>
      <nav className={navClass} role="navigation" aria-label="Primary">
        <div className={innerClass}>
          <a
            href="#hero"
            className={styles.logo}
            onClick={(e) => { e.preventDefault(); scrollTo('#hero') }}
          >
            <span className={styles.logoMark}>YB</span>
            <span className={styles.logoText}>{siteContent.nameEn}</span>
          </a>

          {/* Desktop nav links */}
          <ul className={styles.nav} aria-label="Desktop navigation">
            {navItems.map((item, i) => {
              const linkClass = active === item.key
                ? `${styles.link} ${styles.linkActive}`
                : styles.link
              return (
                <li key={item.key} className={styles.navItem}>
                  <a
                    href={item.href}
                    className={linkClass}
                    onClick={(e) => { e.preventDefault(); scrollTo(item.href) }}
                    aria-current={active === item.key ? 'page' : undefined}
                  >
                    <span className={styles.linkEn}>{item.label}</span>
                    <span className={styles.linkCn}>{item.cn}</span>
                  </a>
                  {i < navItems.length - 1 && (
                    <span className={styles.navDot} aria-hidden="true" />
                  )}
                </li>
              )
            })}
          </ul>

          {/* Mobile hamburger */}
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(true)}
            aria-label="打开导航菜单"
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
          >
            <span className={styles.hamburgerBar} />
            <span className={styles.hamburgerBar} />
            <span className={styles.hamburgerBar} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer overlay */}
      {menuOpen && (
        <div
          className={styles.drawerOverlay}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile drawer panel */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className={styles.drawerHeader}>
          <a
            href="#hero"
            className={styles.logo}
            onClick={(e) => { e.preventDefault(); scrollTo('#hero') }}
          >
            <span className={styles.logoMark}>YB</span>
            <span className={styles.logoText}>{siteContent.nameEn}</span>
          </a>
          <button
            className={styles.drawerClose}
            onClick={() => setMenuOpen(false)}
            aria-label="关闭导航菜单"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <ul className={styles.drawerNav} role="menu">
          {navItems.map((item) => {
            const drawerLinkClass = active === item.key
              ? `${styles.drawerLink} ${styles.drawerLinkActive}`
              : styles.drawerLink
            return (
              <li key={item.key} role="none">
                <a
                  href={item.href}
                  className={drawerLinkClass}
                  onClick={(e) => { e.preventDefault(); scrollTo(item.href) }}
                  role="menuitem"
                  aria-current={active === item.key ? 'page' : undefined}
                >
                  <span className={styles.drawerLinkEn}>{item.label}</span>
                  <span className={styles.drawerLinkCn}>{item.cn}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </>
  )
}
