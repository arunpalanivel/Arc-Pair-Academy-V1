import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Breadcrumb, ReviewNotice } from './Sections';

export default function ReviewPage({ title, intro }: { title: string; intro: string }) {
  return (
    <section className="bg-brand-dark text-white">
      <div className="container-wide min-h-[520px] py-10 sm:py-14">
        <Breadcrumb current={title} />
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-8 text-white/80">{intro}</p>
          <div className="mt-10 space-y-5 rounded-2xl bg-white p-6 text-brand-dark sm:p-10">
            <ReviewNotice>Placeholder content for review — final wording should be added before publishing.</ReviewNotice>
            <p className="text-base leading-7 text-black/70">This page is reserved for Arc Pair Academy information and will be updated with approved content.</p>
            <p className="text-base leading-7 text-black/70">Please review this page with the final operational, legal or support details before launch.</p>
          </div>
          <Link href="/" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-brand-red"><ArrowLeft size={17} /> Back to Home</Link>
        </div>
      </div>
    </section>
  );
}
