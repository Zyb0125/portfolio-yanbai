import ShinyText from './ShinyText'
import './SectionHeader.css'

type SectionHeaderProps = {
  label: string
  title: string
  description?: string
  align?: 'left' | 'center'
  shinyTitle?: boolean
  shinyLabel?: boolean
  titleColor?: string
}

export default function SectionHeader({
  label,
  title,
  description,
  align = 'left',
  shinyTitle = false,
  shinyLabel = false,
  titleColor = '#60a5fa'
}: SectionHeaderProps) {
  return (
    <div className={`section-header section-header--${align}`}>
      <div className="section-header__top">
        <span className="section-header__icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
          </svg>
        </span>
        {shinyLabel ? (
          <ShinyText
            text={label}
            speed={2}
            delay={0}
            color="#60a5fa"
            shineColor="#93c5fd"
            spread={90}
            direction="right"
            className="section-header__label"
          />
        ) : (
          <span className="section-header__label">{label}</span>
        )}
      </div>
      {shinyTitle ? (
        <h2 className="section-header__title">
          <ShinyText
            text={title}
            speed={3}
            delay={0}
            color={titleColor}
            shineColor="#ffffff"
            spread={90}
            direction="right"
          />
        </h2>
      ) : (
        <h2 className="section-header__title">{title}</h2>
      )}
      {description && (
        <p className="section-header__desc">{description}</p>
      )}
    </div>
  )
}
