import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import CtaBanner from '@/components/site/CtaBanner';
import { HeroArtwork, HomePrograms, ReviewNotice, WhyChoose } from '@/components/site/Sections';

export default function Home() {
  return (
    <>
      <section className="bg-brand-dark text-white">
        <div className="container-wide grid min-h-[530px] gap-6 py-8 sm:gap-10 sm:py-16 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:py-16">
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
          <HeroArtwork
            src="/images/heroes/home.png"
            alt="Student learning at a laptop"
            className="aspect-[1.2] max-h-[360px] min-h-[230px] lg:aspect-auto lg:min-h-[340px]"
          />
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
