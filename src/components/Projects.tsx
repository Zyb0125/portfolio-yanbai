import { useState } from 'react';
import { siteContent } from '../data/content';
import AccordionGallery from './AccordionGallery';
import ProjectModal from './ProjectModal';
import SectionHeader from './SectionHeader';
import ScrollReveal from './ScrollReveal';

type GalleryItem = {
  image: string;
  label?: string;
  description?: string;
  details?: string;
  video?: string;
  category?: string;
  year?: string;
  images?: string[];
  tags?: string[];
};

export default function Projects() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<{
    title: string;
    category: string;
    description: string;
    details?: string;
    image: string;
    images?: string[];
    video?: string;
    year?: string;
    tags?: string[];
  } | null>(null);

  const galleryItems: GalleryItem[] = siteContent.projects.map((project) => ({
    image: project.image,
    label: project.title,
    description: project.description,
    details: (project as { details?: string }).details,
    category: project.category,
    year: project.year,
    video: (project as { video?: string }).video,
    images: (project as { images?: string[] }).images,
    tags: (project as { tags?: string[] }).tags,
  }));

  const handleItemClick = (_index: number, item: GalleryItem) => {
    setSelectedProject({
      title: item.label || '',
      category: item.category || '',
      description: item.description || '',
      details: item.details,
      image: item.image,
      images: item.images,
      video: item.video,
      year: item.year,
      tags: item.tags,
    });
    setModalOpen(true);
  };

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            label="Selected Work"
            title="项目介绍"
            description="卫星测控、数据可视化大屏与工业监测系统 —— 涵盖信息架构、栅格化设计、图标体系与遥测可视化的完整落地案例"
            shinyTitle={true}
            shinyLabel={true}
            titleColor="#ffffff"
          />
        </ScrollReveal>

        <ScrollReveal staggerIndex={1}>
          <div className="projects__gallery">
            <AccordionGallery
              items={galleryItems}
              defaultIndex={0}
              height={520}
              gap={14}
              radius={20}
              expandRatio={0.48}
              trigger="hover"
              showLabels={true}
              grayscale={true}
              accentColor="#c4b5fd"
              overlayColor="#0e0e12"
              onItemClick={handleItemClick}
            />
          </div>
        </ScrollReveal>
      </div>

      <ProjectModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        project={selectedProject}
      />
    </section>
  );
}
