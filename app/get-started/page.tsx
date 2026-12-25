'use client';

import { FormEvent, Suspense, useState } from 'react';
import { ArrowRight, BookOpen, BriefcaseBusiness, Layers3 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { Breadcrumb, HeroArtwork, ReviewNotice } from '@/components/site/Sections';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type ProgramId = 'course' | 'internship' | 'project' | 'other';

const options = [
  { id: 'internship' as const, icon: BriefcaseBusiness, title: 'Internship Training', detail: '₹1,499 · 30 days · online' },
  { id: 'course' as const, icon: BookOpen, title: 'Online Courses', detail: '₹999 · 30 days · online' },
  { id: 'project' as const, icon: Layers3, title: 'Final-Year Projects', detail: 'Depends on Scope' },
];

const inputClassName = 'h-12 w-full min-w-0 rounded-lg border border-black/15 px-4 font-normal outline-none transition focus:border-brand-red focus:ring-2 focus:ring-brand-red/20';

const domainOptions = [
  { id: 'java', label: 'Java' },
  { id: 'python', label: 'Python' },
  { id: 'ai', label: 'AI' },
  { id: 'web-development', label: 'Web Development' },
] as const;

function getInitialProgram(value: string | null): ProgramId {
  if (value === 'course' || value === 'internship' || value === 'project' || value === 'other') return value;
  return 'internship';
}

function getInitialDomain(value: string | null, program: ProgramId): string {
  if (program !== 'course' && program !== 'internship') return '';
  return domainOptions.some((option) => option.id === value) ? value ?? '' : '';
}

export default function GetStartedPage() {
  return (
    <Suspense fallback={null}>
      <GetStartedPageContent />
    </Suspense>
  );
}

function GetStartedPageContent() {
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<ProgramId>(() => getInitialProgram(searchParams.get('program')));
  const [selectedItem, setSelectedItem] = useState(() => getInitialDomain(searchParams.get('item'), selected));
  const [sent, setSent] = useState(false);
  const [domainError, setDomainError] = useState(false);

  function handleProgramChange(program: ProgramId) {
    if (program !== selected) setSelectedItem('');
    setSelected(program);
    setDomainError(false);
    setSent(false);
  }

  function handleDomainChange(domain: string) {
    setSelectedItem(domain);
    setDomainError(false);
    setSent(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if ((selected === 'course' || selected === 'internship') && !selectedItem) {
      setDomainError(true);
      setSent(false);
      return;
    }
    setDomainError(false);
    setSent(true);
  }

  return (
    <section className="bg-brand-dark text-white">
      <div className="container-wide py-10 sm:py-14">
        <Breadcrumb current="Get Started" />
        <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold sm:text-5xl">Get Started</h1>
            <p className="mt-5 text-lg leading-8 text-white/80">Choose your program, share your details and take the next step in your tech journey.</p>
          </div>
          <HeroArtwork
            src="/images/heroes/get-started.png"
            alt="Laptop with code beside a desk plant"
            className="aspect-[1.2] max-h-[240px] min-h-[180px] lg:aspect-auto lg:min-h-[220px]"
          />
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="grid gap-4 self-start">
            <h2 className="text-2xl font-bold">Choose a Program</h2>
            {options.map(({ id, icon: Icon, title, detail }) => (
              <button
                key={id}
                type="button"
                onClick={() => handleProgramChange(id)}
                className={`flex items-center gap-4 rounded-xl border p-5 text-left transition ${selected === id ? 'border-brand-red bg-brand-red/15' : 'border-white/15 bg-white/5 hover:border-white/35'}`}
              >
                <Icon className="shrink-0 text-brand-red" size={32} strokeWidth={1.8} />
                <span><strong className="block text-lg">{title}</strong><small className="mt-1 block text-white/65">{detail}</small></span>
              </button>
            ))}
            <ReviewNotice>Application, payment and enrollment confirmation details are placeholders for review.</ReviewNotice>
          </div>
          <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 text-brand-dark sm:p-8">
            <h2 className="text-2xl font-bold">Your Details</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="grid min-w-0 gap-2 text-sm font-semibold">Full Name<input name="name" required onChange={() => setSent(false)} className={inputClassName} placeholder="Enter your full name" /></label>
              <label className="grid min-w-0 gap-2 text-sm font-semibold">Email Address<input name="email" required type="email" onChange={() => setSent(false)} className={inputClassName} placeholder="you@example.com" /></label>
              <label className="grid min-w-0 gap-2 text-sm font-semibold">Phone Number<input name="phone" required type="tel" onChange={() => setSent(false)} className={inputClassName} placeholder="Enter your phone number" /></label>
              <label className="grid min-w-0 gap-2 text-sm font-semibold">College / Institution<input name="college" required onChange={() => setSent(false)} className={inputClassName} placeholder="Enter your college name" /></label>
              <label className="grid min-w-0 gap-2 text-sm font-semibold sm:col-span-2">
                What are you looking for?
                <Select name="program_interest" required value={selected} onValueChange={(value) => handleProgramChange(getInitialProgram(value))}>
                  <SelectTrigger className={`${inputClassName} bg-white`}>
                    <SelectValue placeholder="Select a program" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[var(--radix-select-content-available-height)]">
                    <SelectItem value="course">Courses</SelectItem>
                    <SelectItem value="internship">Internships</SelectItem>
                    <SelectItem value="project">Final Year Projects</SelectItem>
                    <SelectItem value="other">Others</SelectItem>
                  </SelectContent>
                </Select>
              </label>
              {(selected === 'course' || selected === 'internship') && (
                <label className="grid min-w-0 gap-2 text-sm font-semibold sm:col-span-2">
                  {selected === 'course' ? 'Preferred course domain' : 'Preferred internship domain'}
                  <Select value={selectedItem} onValueChange={handleDomainChange}>
                    <SelectTrigger aria-invalid={domainError} className={`${inputClassName} bg-white`}>
                      <SelectValue placeholder="Select a domain" />
                    </SelectTrigger>
                    <SelectContent className="max-h-[var(--radix-select-content-available-height)]">
                      {domainOptions.map((option) => <SelectItem key={option.id} value={option.id}>{option.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  {domainError && <p role="alert" className="text-sm font-medium text-brand-red">Please select a domain.</p>}
                </label>
              )}
              {selected === 'other' && <label className="grid min-w-0 gap-2 text-sm font-semibold sm:col-span-2">Tell us what you need<input name="other_interest" required onChange={() => setSent(false)} className={inputClassName} placeholder="Enter your area of interest" /></label>}
              <input type="hidden" name="domain" value={selectedItem} />
              <input type="hidden" name="program_item" value={selectedItem} />
              <button type="submit" className="button-primary mt-2 w-full sm:col-span-2">Submit Application <ArrowRight size={19} /></button>
              {sent && <p role="status" className="rounded-lg border border-dashed border-brand-red/40 bg-brand-pink px-4 py-3 text-sm font-medium sm:col-span-2">This application form is a placeholder for review and is not connected yet.</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
