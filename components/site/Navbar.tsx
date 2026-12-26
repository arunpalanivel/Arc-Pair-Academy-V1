'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Internships', href: '/internships' },
  { label: 'Courses', href: '/courses' },
  { label: 'Projects', href: '/projects' },
  { label: 'Verify Certificate', href: '/verify' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

function BrandMark() {
  return (
    <Image
      src="/images/brand/arc-pair-logo.png"
      alt=""
      width={56}
      height={56}
      className="h-11 w-11 shrink-0 rounded-full object-contain shadow-sm sm:h-14 sm:w-14"
    />
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-dark text-white">
      <div className="container-wide flex h-[76px] items-center justify-between gap-5 sm:h-[88px]">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3" aria-label="Arc Pair Academy home">
          <BrandMark />
          <span className="max-w-[118px] text-[19px] font-bold leading-[0.95] tracking-[-0.04em] sm:max-w-none sm:text-[23px]">
            Arc Pair<br />Academy
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap py-3 text-[15px] font-medium transition-colors hover:text-brand-red ${
                  isActive ? 'text-brand-red' : 'text-white/90'
                }`}
              >
                {item.label}
                {isActive && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-red" />}
              </Link>
            );
          })}
          <Link href="/get-started" className="button-primary px-6 py-3.5">
            Get Started
          </Link>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={open ? 'mobile-navigation' : undefined}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
          className="rounded-md p-2 text-white transition hover:bg-white/10 lg:hidden"
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-navigation" className="border-t border-white/10 bg-brand-dark px-5 py-4 lg:hidden" aria-label="Mobile navigation">
          <div className="container-wide flex flex-col gap-1 px-0">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-3 text-base font-medium ${isActive ? 'bg-white/10 text-brand-red' : 'text-white/90'}`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href="/get-started" onClick={() => setOpen(false)} className="button-primary mt-3 w-full">
              Get Started
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
