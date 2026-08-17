import { siteContent } from '../data/content'
import { useState } from 'react'
import MagicCard from './MagicCard'
import SectionHeader from './SectionHeader'
import SpotlightCard from './SpotlightCard'
import PortfolioModal from './PortfolioModal'
import ScrollReveal from './ScrollReveal'
import './MagicCard.css'
import './About.css'

const workExperiences = [
  {
    period: '2019-至今',
    company: '北京微纳星空科技有限公司',
    position: 'UI/UX设计师',
    responsibilities: '负责航天测控B端系统、卫星数据可视化大屏、组件库体系搭建，独立完成航天类产品全链路UI&交互设计'
  },
  {
    period: '2017–2019',
    company: '北京博大光通物联科技股份有限公司',
    position: 'UI设计师主管',
    responsibilities: '物联网管理后台、智能硬件配套可视化界面设计'
  },
  {
    period: '早期\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0',
    company: '北京超选科技有限公司',
    position: 'UI设计师',
    responsibilities: '品牌视觉体系、宣传物料、交互页面视觉输出'
  },
  {
    period: '2016前\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0',
    company: '国光设计院三所',
    position: 'CAD现场深化设计师',
    responsibilities: '五星酒店室内深化施工图绘制，对接现场落地施工'
  }
]

interface Certificate {
  label: string
  image: string
  title: string
  year?: string
}

const CERTIFICATE_ICON = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
)

export default function About() {
  const { about } = siteContent
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)
  const [certModal, setCertModal] = useState<Certificate | null>(null)

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index)
  }

  const certificates: Certificate[] = [
    {
      label: '中级设计师',
      image: '/images/designer-cert.png',
      title: '中级设计师证书',
    },
    {
      label: 'Google UX Design',
      image: '/images/google-ux-cert.png',
      title: 'Google UX Design Professional Certificate',
      year: '2024',
    },
  ]

  return (
    <section className="about section" id="about">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            label="About"
            title="个人经历"
            shinyLabel={true}
          />
        </ScrollReveal>

        <div className="about__grid">
          <ScrollReveal className="about__portrait" staggerIndex={0}>
            <div className="about__portrait-frame">
              <img
                src="/portrait.jpg"
                alt={siteContent.name}
                className="about__portrait-img"
              />
              <div className="about__portrait-glow" aria-hidden="true" />
            </div>
            <MagicCard
              className="about__contact-card"
              glowColor="59, 130, 246"
            >
              <span className="about__contact-label">Email</span>
              <a href={`mailto:${about.email}`} className="about__contact-value">
                {about.email}
              </a>
              <span className="about__contact-label">Phone</span>
              <span className="about__contact-value">{about.location}</span>
            </MagicCard>
          </ScrollReveal>

          <div className="about__content">
            <ScrollReveal className="about__top">
              <p className="about__intro">{about.intro}</p>
              <p className="about__experience">{about.experience}</p>
              <p className="about__quote">
                "设计是解决问题的艺术，每一个像素背后都是对用户的理解与尊重。"
              </p>

              <div className="about__roles">
                {siteContent.roles.map((role, index) => {
                  const roleColors = [
                    'rgba(96, 165, 250, 0.25)',  // UI 设计师 - 蓝色
                    'rgba(192, 132, 252, 0.25)', // UX 设计师 - 紫色
                    'rgba(244, 114, 182, 0.25)'  // 视觉设计师 - 粉色
                  ]
                  return (
                    <SpotlightCard
                      key={role}
                      className="about__role-tag"
                      spotlightColor={roleColors[index] || 'rgba(255, 255, 255, 0.25)'}
                    >
                      <span className="about__role-dot" aria-hidden="true" />
                      <span className="about__role-text">{role}</span>
                    </SpotlightCard>
                  )
                })}

                {/* 证书标签 */}
                {certificates.map((cert) => (
                  <button
                    key={cert.label}
                    className="about__cert-tag"
                    onClick={() => setCertModal(cert)}
                    aria-label={`查看证书：${cert.title}`}
                  >
                    <span className="about__cert-dot" aria-hidden="true" />
                    <span className="about__cert-text">{cert.label}</span>
                    <span className="about__cert-icon" aria-hidden="true">
                      {CERTIFICATE_ICON}
                    </span>
                  </button>
                ))}
              </div>

              <div className="about__career">
                <div className="about__career-list">
                  {workExperiences.map((exp, index) => (
                    <div
                      key={index}
                      className={`about__career-item ${expandedIndex === index ? 'is-expanded' : ''}`}
                    >
                      <button
                        className="about__career-header"
                        onClick={() => toggleExpand(index)}
                      >
                        <span className="about__career-period">{exp.period}</span>
                        <span className="about__career-sep">|</span>
                        <span className="about__career-company">{exp.company}</span>
                        <span className="about__career-sep">|</span>
                        <span className="about__career-position">{exp.position}</span>
                        <span className="about__career-arrow">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </span>
                      </button>
                      <div className="about__career-content">
                        <div className="about__career-responsibilities">
                          <p className="about__career-text">{exp.responsibilities}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal className="about__stats-row" staggerIndex={1}>
              {about.stats.map((stat) => (
                <MagicCard
                  key={stat.label}
                  className="about__stat-inline"
                  glowColor="59, 130, 246"
                >
                  <span className="about__stat-value">{stat.value}</span>
                  <span className="about__stat-label">{stat.label}</span>
                </MagicCard>
              ))}
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* 证书弹窗 */}
      <PortfolioModal
        isOpen={certModal !== null}
        onClose={() => setCertModal(null)}
        imageSrc={certModal?.image ?? ''}
        title={certModal?.title ?? ''}
        alt={certModal?.title ?? '证书'}
      />
    </section>
  )
}
