import Link from 'next/link';
import { ArrowRight, Check, Code2, Layers3, Laptop } from 'lucide-react';
import CtaBanner from '@/components/site/CtaBanner';
import { ArtworkPlaceholder, HomePrograms, ReviewNotice, WhyChoose } from '@/components/site/Sections';

export default function Home() {
  return (
    <>
      <section className="bg-brand-dark text-white">
        <div className="container-wide grid min-h-[530px] gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:py-16">
          <div className="animate-float-in">
            <div className="inline-flex rounded-full border border-brand-red/70 px-4 py-2 text-xs font-medium tracking-wide text-white sm:text-sm">
              Online <span className="mx-2 text-brand-red">•</span> Practical <span className="mx-2 text-brand-red">•</span> Industry-Focused
            </div>
            <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-[54px]">
              Learn, Build and Grow Your Tech Career with <span className="text-brand-red">Arc Pair Academy</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
              Internships, courses and final-year projects designed to build real-world skills and career-ready experience.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link href="/get-started" className="button-primary">Explore Programs <ArrowRight size={20} /></Link>
              <Link href="/verify" className="button-secondary">Verify Certificate</Link>
            </div>
          </div>
          <ArtworkPlaceholder label="Hero artwork placeholder — add your artwork" />
        </div>
        <div className="border-t border-white/10">
          <div className="container-wide grid grid-cols-2 divide-x divide-white/15 py-5 sm:grid-cols-4">
            {[
              { icon: Laptop, label: 'Program detail', value: 'For review' },
              { icon: Layers3, label: 'Project detail', value: 'For review' },
              { icon: Code2, label: 'Learning format', value: 'For review' },
              { icon: Check, label: 'Certification detail', value: 'For review' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 px-3 first:pl-0 sm:px-6">
                <Icon className="hidden shrink-0 text-brand-red sm:block" size={28} />
                <div>
                  <p className="text-xs font-semibold text-white/60">{label}</p>
                  <p className="mt-1 text-sm font-semibold sm:text-base">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomePrograms />
      <section className="container-wide pb-12 sm:pb-16">
        <ReviewNotice>Any learner counts, partner names or outcome claims shown in future artwork are placeholders for review.</ReviewNotice>
      </section>
      <WhyChoose />
      <CtaBanner />
    </>
  );
}
