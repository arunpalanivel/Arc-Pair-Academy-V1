'use client';

import { FormEvent, useState } from 'react';
import { ArrowRight, FileText, Keyboard, ShieldCheck } from 'lucide-react';
import CtaBanner from '@/components/site/CtaBanner';
import { Breadcrumb, HeroArtwork } from '@/components/site/Sections';

export default function VerifyPage() {
  const [certificateId, setCertificateId] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <section className="bg-brand-dark text-white">
        <div className="container-wide relative py-9 sm:py-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div>
              <Breadcrumb current="Verify Certificate" />
              <h1 className="text-4xl font-bold sm:text-5xl lg:text-[52px]">Verify Certificate</h1>
              <p className="mt-5 max-w-xl text-lg leading-7 text-white/85">Verify the authenticity of any certificate issued by Arc Pair Academy.</p>
            </div>
            <HeroArtwork
              src="/images/heroes/verify-certificate.png"
              alt="Certificate shield illustration"
              className="hidden aspect-[1.7] max-h-[260px] min-h-[170px] lg:block"
            />
          </div>
          <form onSubmit={handleSubmit} className="relative z-10 mt-9 rounded-2xl bg-white p-6 text-brand-dark shadow-[0_10px_30px_rgba(0,0,0,0.2)] sm:p-10">
            <label htmlFor="certificate-id" className="text-base font-semibold">Enter Certificate ID</label>
            <input
              id="certificate-id"
              value={certificateId}
              onChange={(event) => setCertificateId(event.target.value)}
              placeholder="e.g., APA-INT-2026-000123"
              className="mt-3 h-14 w-full rounded-lg border border-black/20 px-4 text-base outline-none transition placeholder:text-black/40 focus:border-brand-red focus:ring-2 focus:ring-brand-red/20"
            />
            <button type="submit" className="button-primary mt-4 w-full">
              Verify Certificate <ArrowRight size={20} />
            </button>
            {submitted && (
              <p className="mt-4 rounded-lg border border-dashed border-brand-red/40 bg-brand-pink px-4 py-3 text-sm font-medium">
                Certificate verification is not yet connected. This result is for review and no certificate status was checked.
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="container-wide section-space">
        <h2 className="text-3xl font-bold sm:text-[34px]">How It Works</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {[
            { icon: FileText, title: 'Find the ID on\nyour certificate' },
            { icon: Keyboard, title: 'Enter the\nCertificate ID' },
            { icon: ShieldCheck, title: 'View the\nverification result' },
          ].map(({ icon: Icon, title }) => (
            <div key={title} className="flex min-h-[145px] flex-col items-center justify-center rounded-xl border border-[#eadfe0] bg-white px-5 py-6 text-center shadow-[0_5px_16px_rgba(18,16,21,0.05)]">
              <Icon className="text-brand-red" size={38} strokeWidth={1.8} />
              <h3 className="mt-4 whitespace-pre-line text-base font-semibold leading-6">{title}</h3>
            </div>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
