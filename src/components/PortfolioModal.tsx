import { useEffect, useRef } from 'react';
import './PortfolioModal.css';

/**
 * PortfolioModal —— 作品集长图弹窗
 *
 * 功能要点：
 *  - 顶部固定标题栏（滚动时不跟随移动），左侧标题、右侧操作按钮
 *  - 半透明黑色蒙层，点击空白区域关闭，点击图片区域不关闭
 *  - 右上角关闭 × 按钮 + 下载按钮（风格一致）
 *  - ESC 键盘关闭
 *  - 图片固定宽度 960px，高度按原图自适应
 *  - 内容过长时弹窗区域支持纵向滚动，移动端 < 960px 时等比例缩小
 *  - 外部传入图片资源路径
 *
 * Props:
 *  - isOpen:      是否打开
 *  - onClose:     关闭回调
 *  - imageSrc:    本地图片资源路径（如 '/images/portfolio.png'）
 *  - downloadUrl: 下载链接（可选，默认与 imageSrc 相同）
 *  - title:       标题文本（默认 '近期作品集'）
 *  - alt:         图片 alt 文本（默认 '近期作品集长图'）
 */

interface PortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  downloadUrl?: string;
  title?: string;
  alt?: string;
}

export default function PortfolioModal({
  isOpen,
  onClose,
  imageSrc,
  downloadUrl,
  title = '近期作品集',
  alt = '近期作品集长图'
}: PortfolioModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // ESC 键关闭
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // 打开时禁止 body 滚动，关闭时恢复
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // 仅在打开时挂载到 DOM，避免空渲染
  if (!isOpen) return null;

  // 阻止点击图片区域冒泡到蒙层（防止误关闭）
  const stopPropagation = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  // 下载按钮处理：新窗口打开（保留原文件名）
  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = downloadUrl || imageSrc;
    // 从路径中提取文件名作为下载名
    const filename = (downloadUrl || imageSrc).split('/').pop() || 'portfolio.png';
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className="portfolio-modal"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* 蒙层：点击关闭 */}
      <div
        ref={overlayRef}
        className="portfolio-modal__overlay"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 弹窗主体：点击图片不关闭 */}
      <div
        ref={dialogRef}
        className="portfolio-modal__dialog"
        onClick={stopPropagation}
      >
        {/* 固定标题栏：滚动时不跟随 */}
        <header className="portfolio-modal__header">
          <h3 className="portfolio-modal__title">{title}</h3>

          <div className="portfolio-modal__actions">
            {/* 下载按钮：与关闭按钮风格一致 */}
            <button
              type="button"
              className="portfolio-modal__action"
              onClick={handleDownload}
              aria-label="下载作品集"
              title="下载作品集"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </button>

            {/* 关闭按钮 */}
            <button
              type="button"
              className="portfolio-modal__action"
              onClick={onClose}
              aria-label="关闭弹窗"
              title="关闭"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </header>

        {/* 滚动容器：图片过长时滚动（标题栏不参与滚动） */}
        <div className="portfolio-modal__scroll">
          <img
            className="portfolio-modal__image"
            src={imageSrc}
            alt={alt}
            draggable={false}
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}
