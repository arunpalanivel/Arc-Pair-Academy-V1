import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="container-wide pb-14 sm:pb-20">
      <div className="relative overflow-hidden rounded-2xl bg-brand-dark px-6 py-8 text-white sm:px-10 sm:py-9">
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_70%_55%,rgba(227,34,43,0.95),transparent_60%)] opacity-90" />
        <div className="absolute -right-2 bottom-0 h-24 w-52 -skew-x-12 bg-brand-red/20 blur-2xl sm:h-32 sm:w-72" />
        <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Ready to Upskill?</h2>
            <p className="mt-2 max-w-[520px] text-sm leading-6 text-white/90 sm:text-base">
              Join our internship, course or project program and take the next step in your tech journey.
            </p>
          </div>
          <Link href="/get-started" className="button-primary shrink-0">
            Get Started <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}
