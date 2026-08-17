import { siteContent } from '../data/content'
import BorderGlow from './BorderGlow'
import SectionHeader from './SectionHeader'
import SoftwareCarousel from './SoftwareCarousel'
import ScrollReveal from './ScrollReveal'

export default function Strengths() {
  const isImageIcon = (icon: string) =>
    /\.(png|jpg|jpeg|svg|gif|webp)(\?.*)?$/i.test(icon)

  return (
    <section className="strengths section" id="strengths">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            label="Expertise"
            title="个人优势"
            description="融合视觉美学、AI 产品思维与品牌策略，为复杂项目提供系统化设计解决方案"
            shinyTitle={true}
            shinyLabel={true}
            titleColor="#ffffff"
          />
        </ScrollReveal>

        <div className="strengths__grid">
          {siteContent.strengths.map((item, index) => (
            <ScrollReveal key={item.id} staggerIndex={index}>
              <BorderGlow
                className="strength-card-wrap"
                backgroundColor="#120F17"
                borderRadius={24}
                glowRadius={28}
                glowIntensity={0.7}
                edgeSensitivity={42}
                coneSpread={18}
                glowColor="200 85% 65%"
                colors={['#c084fc', '#f472b6', '#38bdf8']}
                animated={false}
              >
                <article
                  className="strength-card"
                  style={{
                    padding: '2.2em',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '24px'
                  }}
                >
                  <span className="strength-card__icon" aria-hidden="true">
                    {isImageIcon(item.icon) ? (
                      <img src={item.icon} alt="" />
                    ) : (
                      item.icon
                    )}
                  </span>
                  <h3 className="strength-card__title">{item.title}</h3>
                  <p className="strength-card__desc">{item.description}</p>
                  <div className="strength-card__line" aria-hidden="true" />
                </article>
              </BorderGlow>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal staggerIndex={siteContent.strengths.length}>
          <SoftwareCarousel />
        </ScrollReveal>
      </div>
    </section>
  )
}