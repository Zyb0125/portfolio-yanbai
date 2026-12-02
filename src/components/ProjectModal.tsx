import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './ProjectModal.css';

type ProjectModalProps = {
  isOpen: boolean;
  onClose: () => void;
  project: {
    title: string;
    category: string;
    description: string;
    details?: string;
    image: string;
    images?: string[];
    video?: string;
    year?: string;
    tags?: string[];
  } | null;
};

const ProjectModal = ({ isOpen, onClose, project }: ProjectModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  // 控制是否渲染 DOM，确保退场动画能完整播放
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (isOpen) setShouldRender(true);
  }, [isOpen]);

  useEffect(() => {
    if (!shouldRender || !modalRef.current || !contentRef.current || !overlayRef.current) return;

    if (isOpen) {
      // 锁定 body 滚动
      document.body.style.overflow = 'hidden';
      // 进入动画
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 24, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power3.out' }
      );
    } else {
      // 退场动画
      const tl = gsap.timeline({
        onComplete: () => {
          setShouldRender(false);
          document.body.style.overflow = '';
        },
      });
      tl.to(contentRef.current, { opacity: 0, y: 16, scale: 0.98, duration: 0.25, ease: 'power2.in' })
        .to(overlayRef.current, { opacity: 0, duration: 0.2, ease: 'power2.in' }, '-=0.15');
    }
  }, [isOpen, shouldRender]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // 卸载前恢复 body 滚动
  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  if (!shouldRender || !project) return null;

  // 合并主图与多图素材，去重
  const galleryImages = Array.from(
    new Set([project.image, ...(project.images ?? [])].filter(Boolean))
  );

  return (
    <div ref={modalRef} className="project-modal" role="dialog" aria-modal="true">
      <div ref={overlayRef} className="project-modal__overlay" onClick={onClose} />

      <div ref={contentRef} className="project-modal__content">
        {/* 固定置顶毛玻璃标题栏：仅保留关闭按钮，简约紧凑 */}
        <header className="project-modal__header">
          <button className="project-modal__close" onClick={onClose} aria-label="关闭">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </header>

        {/* 可滚动主体 */}
        <div className="project-modal__body">
          {project.video ? (
            <video
              src={project.video}
              controls
              autoPlay
              muted
              loop
              playsInline
              className="project-modal__video"
              poster={project.image}
            />
          ) : (
            <img
              src={project.image}
              alt={project.title}
              className="project-modal__image"
            />
          )}

          {/* 项目图文详情 */}
          <div className="project-modal__info">
            <h3 className="project-modal__title">{project.title}</h3>
            <p className="project-modal__description">{project.description}</p>
            {project.details && <p className="project-modal__details">{project.details}</p>}
          </div>

          {/* 能力标签：证明这个项目用到了什么方法 */}
          {project.tags && project.tags.length > 0 && (
            <div className="project-modal__tags">
              {project.tags.map((tag) => (
                <span key={tag} className="project-modal__tag-item">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* 多张项目展示图排版 */}
          {galleryImages.length > 1 && (
            <div className="project-modal__gallery">
              {galleryImages.slice(1).map((src, idx) => (
                <figure key={src} className="project-modal__gallery-item">
                  <img src={src} alt={`${project.title} - 图 ${idx + 2}`} loading="lazy" />
                </figure>
              ))}
            </div>
          )}

          {/* 底部标签 / 年份 / 项目名 */}
          <footer className="project-modal__footer">
            {project.category && (
              <span className="project-modal__tag">{project.category}</span>
            )}
            {project.year && (
              <span className="project-modal__tag project-modal__tag-year">{project.year}</span>
            )}
            {project.tags?.map((tag) => (
              <span key={tag} className="project-modal__tag">
                {tag}
              </span>
            ))}
            <span className="project-modal__tag project-modal__tag-year">{project.title}</span>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
