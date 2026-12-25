import { Award, BrainCircuit, CalendarDays, Code2, Globe2, Layers3 } from 'lucide-react';
import { FeatureGrid, ProgramHero, ProgramOptionGrid, ProgramOption, SharedCta } from '@/components/site/Sections';

const courseHighlights = [
  { icon: Code2, title: 'Java Backend\nDevelopment' },
  { icon: BrainCircuit, title: 'Python for\nAI & Data' },
  { icon: Layers3, title: 'Full Stack\nWeb Development' },
  { icon: Globe2, title: 'AI & Machine\nLearning' },
];

const courseOptions: ProgramOption[] = [
  { id: 'java', title: 'Java', description: 'Backend development learning path.', icon: Code2 },
  { id: 'python', title: 'Python', description: 'Programming fundamentals and practice.', icon: BrainCircuit },
  { id: 'ai', title: 'AI', description: 'An introduction to AI-focused learning.', icon: BrainCircuit },
  { id: 'web-development', title: 'Web Development', description: 'Build skills for modern web projects.', icon: Globe2 },
];

export default function CoursesPage() {
  return (
    <>
      <ProgramHero
        breadcrumb="Courses"
        title="Online Courses"
        description="Learn in-demand technologies with a structured, practical and beginner-friendly approach."
        action="Explore Courses"
        href="#course-options"
        artworkSrc="/images/heroes/courses.png"
        artworkAlt="Computer displaying code beside books and plants"
      />
      <FeatureGrid title="Popular Courses" features={courseHighlights} />
      <ProgramOptionGrid id="course-options" title="Explore Courses" program="course" options={courseOptions} />
      <section className="container-wide -mt-8 pb-14 sm:-mt-12 sm:pb-20">
        <div className="flex flex-wrap gap-3 text-sm text-black/70">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm"><CalendarDays size={16} className="text-brand-red" /> 30 Days</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm"><Award size={16} className="text-brand-red" /> Certificate included</span>
        </div>
      </section>
      <SharedCta />
    </>
  );
}
