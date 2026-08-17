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
            description="涵盖航天科技 B 端、AI 产品界面与品牌视觉等方向的代表性案例"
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
