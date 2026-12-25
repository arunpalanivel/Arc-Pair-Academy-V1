import { BadgeCheck, BriefcaseBusiness, CalendarDays, ClipboardPenLine, Code2, FileCode2, Globe2, GraduationCap } from 'lucide-react';
import { FeatureGrid, ProgramHero, ProgramOptionGrid, ProgramOption, SharedCta } from '@/components/site/Sections';

const features = [
  { icon: BriefcaseBusiness, title: 'Internship\nOffer Letter' },
  { icon: BadgeCheck, title: 'Structured\nTraining' },
  { icon: CalendarDays, title: 'Weekly\nLogbook' },
  { icon: ClipboardPenLine, title: 'Practical\nAssignments' },
  { icon: GraduationCap, title: 'Completion\nCertificate' },
];

const internshipOptions: ProgramOption[] = [
  { id: 'java', title: 'Java', description: 'Practical Java development internship.', icon: Code2 },
  { id: 'python', title: 'Python', description: 'Practical Python development internship.', icon: FileCode2 },
  { id: 'ai', title: 'AI', description: 'Practical AI-focused internship learning.', icon: BriefcaseBusiness },
  { id: 'web-development', title: 'Web Development', description: 'Practical web development internship.', icon: Globe2 },
];

export default function InternshipsPage() {
  return (
    <>
      <ProgramHero
        breadcrumb="Internships"
        title="Internship Training"
        description="A 30-day online internship program with hands-on learning, practical assignments and real-time project exposure."
        action="Explore Internships"
        href="#internship-options"
        artworkSrc="/images/heroes/internships.png"
        artworkAlt="Laptop displaying code beside a desk plant"
      />
      <FeatureGrid title="What You'll Get" features={features} />
      <ProgramOptionGrid id="internship-options" title="Explore Internships" program="internship" options={internshipOptions} />
      <SharedCta />
    </>
  );
}
