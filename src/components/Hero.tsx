import { siteContent } from '../data/content'
import SoftAurora from './SoftAurora'
import LineSidebar from './LineSidebar'
import SpecularButton from './SpecularButton'
import ShinyText from './ShinyText'
import PortfolioModal from './PortfolioModal'
import FadeIn from './FadeIn'
import { useState } from 'react'

export default function Hero() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  // 作品集长图弹窗状态
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false)

  // 本地作品集长图资源路径（public 目录下的图片）
  const portfolioImage = '/images/portfolio.jpg'

  return (
    <section className="hero" id="hero">
      <div className="hero__video-wrap">
        <SoftAurora
          speed={0.6}
          scale={1.5}
          brightness={1.4}
          color1="#a5b4fc"
          color2="#f0abfc"
          noiseFrequency={2.5}
          noiseAmplitude={1.0}
          bandHeight={0.5}
          bandSpread={1.0}
          octaveDecay={0.1}
          layerOffset={0.15}
          colorSpeed={1.0}
          enableMouseInteraction={true}
          mouseInfluence={0.25}
        />
        <div className="hero__overlay" />
        <div className="hero__grid" aria-hidden="true" />
      </div>

      <div className="container hero__content">
        <div className="hero__row">
          <FadeIn className="hero__center" staggerIndex={0}>
            <span className="hero__eyebrow-tag">Design Works</span>

            <h1 className="hero__title">
           <ShinyText
           text="UI/UX"
          speed={2}
          delay={0}
          color="#f0f6ff"
          shineColor="#f0f6ff"
          spread={90}
          direction="right"
          className="hero__title-en"
         />
         <ShinyText
         text=" DESIGN WORKS"
         speed={2}
         delay={0}
         color="#60a5fa"
         shineColor="#93c5fd"
         spread={90}
         direction="right"
         className="hero__title-en"
         />
  <span className="hero__title-cn">{siteContent.name}</span>
</h1>

            <p className="hero__subtitle">{siteContent.heroSubtitle}</p>

            {/* 关键数字：用客观事实替代形容词，3 秒建立分量 */}
            <div className="hero__stats">
              {siteContent.about.stats.map((stat) => (
                <div key={stat.label} className="hero__stat">
                  <span className="hero__stat-value">{stat.value}</span>
                  <span className="hero__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="hero__actions">
              <SpecularButton
                size="lg"
                radius={20}
                lineColor="#f0abfc"
                baseColor="#3a3a4a"
                textColor="#ffffff"
                intensity={2.5}
                shineSize={12}
                shineFade={35}
                thickness={1.5}
                followMouse
                proximity={200}
                onClick={() => setIsPortfolioOpen(true)}
              >
                查看作品
              </SpecularButton>
              <button className="btn btn--ghost" onClick={() => scrollTo('#contact')}>
                联系合作 →
              </button>
            </div>
          </FadeIn>

          <FadeIn className="hero__sidebar" staggerIndex={1}>
            <LineSidebar
              items={['Figma', 'Photoshop', 'Illustrator', 'After Effects', 'Blender', 'Cinema 4D', '3dsMax', 'Axure']}
              accentColor="#f0abfc"
              textColor="#6a6a7a"
              markerColor="#3a3a4a"
              showIndex={false}
              showMarker={true}
              proximityRadius={60}
              maxShift={15}
              itemGap={24}
              fontSize={0.65}
              smoothing={120}
              reverse={true}
            />
          </FadeIn>
        </div>

        <FadeIn className="hero__scroll-hint" staggerIndex={2}>
          <span>Scroll</span>
          <div className="hero__scroll-line" />
        </FadeIn>
      </div>

      {/* 作品集长图弹窗 —— 点击查看作品触发 */}
      <PortfolioModal
        isOpen={isPortfolioOpen}
        onClose={() => setIsPortfolioOpen(false)}
        imageSrc={portfolioImage}
        alt="张岩柏作品集长图"
      />
    </section>
  )
}
