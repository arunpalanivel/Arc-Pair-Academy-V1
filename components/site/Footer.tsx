import Link from 'next/link';

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'Internships', href: '/internships' },
  { label: 'Courses', href: '/courses' },
  { label: 'Projects', href: '/projects' },
  { label: 'Verify Certificate', href: '/verify' },
  { label: 'About', href: '/about' },
  { label: 'Get Started', href: '/get-started' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Refund', href: '/refund' },
];

export default function Footer() {
  return (
    <footer className="border-t border-brand-dark/10 bg-white">
      <div className="container-wide py-12 sm:py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Link href="/" className="text-xl font-bold tracking-[-0.04em]">
              <span className="text-brand-red">Arc Pair</span> Academy
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-black/60">
              Practical learning and project support for your next tech step.
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-black/70 sm:grid-cols-3 lg:max-w-[650px]">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-brand-red">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-10 border-t border-black/10 pt-5 text-xs text-black/50">
          © {new Date().getFullYear()} Arc Pair Academy. Content and policies are for review.
        </div>
      </div>
    </footer>
  );
}
