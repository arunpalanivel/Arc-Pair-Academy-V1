import Link from 'next/link';
import { ArrowRight, Check, Code2, FileCheck2, Laptop, Layers3, ShieldCheck } from 'lucide-react';
import CtaBanner from './CtaBanner';

type IconType = typeof Check;

type Feature = {
  title: string;
  icon: IconType;
};

export function Breadcrumb({ current }: { current: string }) {
  return (
    <div className="mb-8 flex items-center gap-3 text-sm text-white/75 sm:text-base">
      <Link href="/" className="transition hover:text-white">Home</Link>
      <span>/</span>
      <span>{current}</span>
    </div>
  );
}

export function ArtworkPlaceholder({ label = 'Artwork placeholder — for review' }: { label?: string }) {
  return (
    <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#22151b] sm:min-h-[340px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_35%,rgba(227,34,43,0.8),transparent_36%),linear-gradient(135deg,#141117_15%,#4b111b_100%)]" />
      <div className="absolute bottom-0 right-10 h-28 w-40 rounded-t-[50%] border-t border-white/10 bg-black/30 blur-sm sm:right-16 sm:h-40 sm:w-56" />
      <div className="relative max-w-[230px] rounded-lg border border-dashed border-white/40 bg-black/25 px-5 py-4 text-center text-xs font-medium leading-5 text-white/80 backdrop-blur-sm">
        {label}
      </div>
    </div>
  );
}

export function InfoPills({ certificate = true }: { certificate?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <span className="rounded-lg border border-white/30 px-4 py-2 text-sm text-white sm:text-base">30 Days</span>
      <span className="rounded-lg border border-white/30 px-4 py-2 text-sm text-white sm:text-base">Online</span>
      {certificate && <span className="rounded-lg border border-white/30 px-4 py-2 text-sm text-white sm:text-base">Certificate</span>}
    </div>
  );
}

export function ProgramHero({
  breadcrumb,
  title,
  description,
  action,
  href,
  type = 'course',
}: {
  breadcrumb: string;
  title: string;
  description: string;
  action: string;
  href: string;
  type?: 'course' | 'project';
}) {
  return (
    <section className="bg-brand-dark text-white">
      <div className="container-wide grid gap-10 py-10 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-12">
        <div className="animate-float-in">
          <Breadcrumb current={breadcrumb} />
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-[56px]">{title}</h1>
          <p className="mt-6 max-w-[650px] text-lg leading-8 text-white/85 sm:text-xl">{description}</p>
          {type === 'course' && <div className="mt-7"><InfoPills /></div>}
          <Link href={href} className="button-primary mt-8">
            {action} <ArrowRight size={20} />
          </Link>
        </div>
        <ArtworkPlaceholder label={`${breadcrumb} artwork placeholder — for review`} />
      </div>
    </section>
  );
}

export function FeatureGrid({ title, features }: { title: string; features: Feature[] }) {
  return (
    <section className="container-wide section-space">
      <h2 className="text-3xl font-bold sm:text-[34px]">{title}</h2>
      <div className={`mt-7 grid gap-4 sm:grid-cols-2 ${features.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-5'}`}>
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div key={feature.title} className="flex min-h-[150px] flex-col items-center justify-center rounded-xl border border-[#eadfe0] bg-white px-4 py-6 text-center shadow-[0_5px_16px_rgba(18,16,21,0.05)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(18,16,21,0.09)]">
              <Icon className="text-brand-red" size={38} strokeWidth={1.8} />
              <h3 className="mt-5 whitespace-pre-line text-base font-semibold leading-6">{feature.title}</h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export type ProgramOption = {
  id: string;
  title: string;
  description: string;
  icon: IconType;
};

export function ProgramOptionGrid({
  id,
  title,
  program,
  options,
}: {
  id: string;
  title: string;
  program: 'course' | 'internship';
  options: ProgramOption[];
}) {
  return (
    <section id={id} className="container-wide pb-14 sm:pb-20">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Choose your focus</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-[34px]">{title}</h2>
        </div>
        <p className="text-sm text-black/60">Apply to continue with your details.</p>
      </div>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {options.map(({ id: optionId, title: optionTitle, description, icon: Icon }) => (
          <article key={optionId} className="flex flex-col rounded-xl border border-[#eadfe0] bg-white p-5 shadow-[0_5px_16px_rgba(18,16,21,0.05)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(18,16,21,0.1)]">
            <Icon className="text-brand-red" size={34} strokeWidth={1.8} />
            <h3 className="mt-5 text-lg font-bold">{optionTitle}</h3>
            <p className="mt-2 min-h-[48px] text-sm leading-6 text-black/65">{description}</p>
            <Link href={`/get-started?program=${program}&item=${encodeURIComponent(optionId)}`} className="button-primary mt-5 w-full py-3 text-sm">
              Apply Now <ArrowRight size={17} />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ReviewNotice({ children = 'Content placeholder — for review' }: { children?: string }) {
  return <p className="rounded-lg border border-dashed border-brand-red/40 bg-brand-pink px-4 py-3 text-sm font-medium text-brand-dark">{children}</p>;
}

export function HomePrograms() {
  const programs = [
    {
      icon: Laptop,
      title: 'Internship Training',
      description: 'Hands-on, project-based internship to gain practical experience.',
      tags: ['30 Days', 'Online'],
      price: '₹1,499',
      action: 'View Internship',
      href: '/internships',
    },
    {
      icon: Code2,
      title: 'Online Courses',
      description: 'Structured, hands-on courses to strengthen your technical skills.',
      tags: ['30 Days', 'Online'],
      price: '₹999',
      action: 'View Courses',
      href: '/courses',
    },
    {
      icon: Layers3,
      title: 'Final-Year Projects',
      description: 'End-to-end project support with implementation, research paper and documentation.',
      tags: ['Academic', 'Mini', 'Major'],
      price: 'Depends on Scope',
      action: 'Get Project Support',
      href: '/projects',
    },
  ];

  return (
    <section className="container-wide section-space pt-12 sm:pt-16">
      <div className="text-center">
        <h2 className="text-3xl font-bold sm:text-[34px]">Our Programs</h2>
        <p className="mt-2 text-black/70">Choose a program that fits your goal and start building real skills.</p>
      </div>
      <div className="mt-7 grid gap-5 lg:grid-cols-3">
        {programs.map((program) => {
          const Icon = program.icon;
          return (
            <article key={program.title} className="flex flex-col rounded-xl border border-[#eadfe0] bg-white p-6 shadow-[0_5px_16px_rgba(18,16,21,0.05)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(18,16,21,0.1)]">
              <Icon className="text-brand-red" size={38} strokeWidth={1.8} />
              <h3 className="mt-6 text-xl font-bold">{program.title}</h3>
              <p className="mt-2 min-h-[72px] text-[15px] leading-6 text-black/75">{program.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {program.tags.map((tag) => <span key={tag} className="rounded-full bg-brand-pink px-3 py-1 text-xs font-semibold">{tag}</span>)}
              </div>
              <p className="mt-4 text-xl font-bold text-brand-red">{program.price}</p>
              <Link href={program.href} className="button-primary mt-4 w-full py-3 text-sm">
                {program.action} <ArrowRight size={18} />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function WhyChoose() {
  const items = [
    { icon: Laptop, title: 'Online' },
    { icon: Check, title: 'Practical Learning' },
    { icon: Layers3, title: 'Industry-Relevant' },
    { icon: ShieldCheck, title: 'Verified Certificates' },
    { icon: FileCheck2, title: 'Guidance & Support' },
  ];
  return (
    <section className="container-wide pb-14 sm:pb-20">
      <div className="rounded-2xl bg-brand-pink px-5 py-8 sm:px-8">
        <h2 className="text-center text-2xl font-bold sm:text-[27px]">Why Choose Arc Pair Academy?</h2>
        <div className="mt-7 grid grid-cols-2 divide-x divide-brand-red/20 sm:grid-cols-5">
          {items.map(({ icon: Icon, title }) => (
            <div key={title} className="flex flex-col items-center gap-3 px-3 py-3 text-center last:col-span-2 sm:last:col-span-1">
              <Icon className="text-brand-red" size={30} strokeWidth={1.8} />
              <span className="text-sm font-semibold leading-5">{title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SharedCta() {
  return <CtaBanner />;
}
