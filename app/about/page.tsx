import { ArrowRight, BookOpen, BriefcaseBusiness, Target } from 'lucide-react';
import Link from 'next/link';
import CtaBanner from '@/components/site/CtaBanner';
import { Breadcrumb, HeroArtwork, ReviewNotice } from '@/components/site/Sections';

export default function AboutPage() {
  return (
    <>
      <section className="bg-brand-dark text-white">
        <div className="container-wide grid gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <Breadcrumb current="About" />
            <h1 className="text-4xl font-bold sm:text-5xl lg:text-[56px]">About Arc Pair Academy</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/85">A practical learning space for people who want to learn, build and grow in technology.</p>
            <Link href="/get-started" className="button-primary mt-8">Get Started <ArrowRight size={20} /></Link>
          </div>
          <HeroArtwork
            src="/images/heroes/about.png"
            alt="Computer displaying code beside books and plants"
            className="aspect-[1.2] max-h-[360px] min-h-[230px] lg:aspect-auto lg:min-h-[340px]"
          />
        </div>
      </section>
      <section className="container-wide section-space">
        <div className="max-w-3xl">
          <p className="eyebrow">Our approach</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-[38px]">Learning that stays close to real work.</h2>
          <p className="mt-5 text-lg leading-8 text-black/70">Arc Pair Academy offers structured online programs and project support designed around practice, clarity and useful outcomes.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { icon: BookOpen, title: 'Learn with structure', text: 'Clear program formats and practical activities.' },
            { icon: Target, title: 'Build with purpose', text: 'Work toward a focused course or project goal.' },
            { icon: BriefcaseBusiness, title: 'Grow with guidance', text: 'Get support as you move through your learning journey.' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-[#eadfe0] bg-white p-6 shadow-[0_5px_16px_rgba(18,16,21,0.05)]">
              <Icon className="text-brand-red" size={34} strokeWidth={1.8} />
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-black/65">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 max-w-3xl"><ReviewNotice>Team details, learner outcomes and partner information are placeholders for review.</ReviewNotice></div>
      </section>
      <CtaBanner />
    </>
  );
}
