import { ClipboardCheck, Code2, FilePenLine, FileText, HelpCircle } from 'lucide-react';
import { FeatureGrid, ProgramHero, SharedCta } from '@/components/site/Sections';

const features = [
  { icon: ClipboardCheck, title: 'Project\nDevelopment' },
  { icon: FileText, title: 'Research\nPaper' },
  { icon: FilePenLine, title: 'Project\nDocumentation' },
  { icon: HelpCircle, title: 'Explanation\n& Guidance' },
  { icon: Code2, title: 'Source Code\n& Support' },
];

export default function ProjectsPage() {
  return (
    <>
      <ProgramHero
        breadcrumb="Projects"
        title="Final-Year Projects"
        description="End-to-end project support for academic requirements with implementation, research paper and documentation."
        action="Contact Us"
        href="/contact?type=project"
        artworkSrc="/images/heroes/projects.png"
        artworkAlt="Laptop displaying a project rocket beside books and a plant"
        type="project"
      />
      <FeatureGrid title="What's Included" features={features} />
      <SharedCta />
    </>
  );
}
