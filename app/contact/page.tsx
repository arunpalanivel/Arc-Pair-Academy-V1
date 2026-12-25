'use client';

import { FormEvent, Suspense, useState } from 'react';
import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { Breadcrumb, ReviewNotice } from '@/components/site/Sections';

const inputClassName = 'h-12 rounded-lg border border-black/15 px-4 font-normal outline-none transition focus:border-brand-red focus:ring-2 focus:ring-brand-red/20';

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactPageContent />
    </Suspense>
  );
}

function ContactPageContent() {
  const searchParams = useSearchParams();
  const projectEnquiry = searchParams.get('type') === 'project';
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section className="bg-brand-dark text-white">
      <div className="container-wide py-10 sm:py-14">
        <Breadcrumb current={projectEnquiry ? 'Project Enquiry' : 'Contact'} />
        <div className="grid gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <h1 className="text-4xl font-bold sm:text-5xl">{projectEnquiry ? 'Project Enquiry' : 'Contact'}</h1>
            <p className="mt-5 text-lg leading-8 text-white/80">
              {projectEnquiry
                ? 'Tell us what your final-year project needs and our team will reach out to you.'
                : 'Have a question about a program? Share a few details and our team will reach out to you.'}
            </p>
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 text-white/80"><Mail className="text-brand-red" size={20} /> Contact details for review</div>
              <div className="flex items-center gap-3 text-white/80"><MessageCircle className="text-brand-red" size={20} /> Response channel for review</div>
            </div>
            <div className="mt-8"><ReviewNotice>Contact email, phone and response times are placeholders for review.</ReviewNotice></div>
          </div>
          <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 text-brand-dark sm:p-9">
            <h2 className="text-2xl font-bold">{projectEnquiry ? 'Tell us about your project' : 'Send an enquiry'}</h2>
            <div className="mt-6 grid gap-4">
              <label className="grid gap-2 text-sm font-semibold">Name<input name="name" required className={inputClassName} placeholder="Your name" /></label>
              <label className="grid gap-2 text-sm font-semibold">Email<input name="email" required type="email" className={inputClassName} placeholder="you@example.com" /></label>
              <label className="grid gap-2 text-sm font-semibold">Phone<input name="phone" required type="tel" className={inputClassName} placeholder="Your phone number" /></label>
              {projectEnquiry && <label className="grid gap-2 text-sm font-semibold">College / Institution<input name="college" className={inputClassName} placeholder="Your college name" /></label>}
              <label className="grid gap-2 text-sm font-semibold">{projectEnquiry ? 'Project details' : 'Message'}<textarea name="message" required className="min-h-[130px] rounded-lg border border-black/15 p-4 font-normal outline-none transition focus:border-brand-red focus:ring-2 focus:ring-brand-red/20" placeholder={projectEnquiry ? 'Tell us about your project requirements' : 'How can we help?'} /></label>
              <button type="submit" className="button-primary mt-2 w-full">{projectEnquiry ? 'Send Project Enquiry' : 'Send Enquiry'} <ArrowRight size={19} /></button>
              {sent && <p className="rounded-lg border border-dashed border-brand-red/40 bg-brand-pink px-4 py-3 text-sm font-medium">Your message flow is a placeholder for review and is not connected yet.</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
