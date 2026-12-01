import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigate, type Route } from '@/lib/router';
import { site } from '@/lib/site-data';

const links: { label: string; route: Route }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About', route: 'about' },
  { label: 'Services', route: 'services' },
  { label: 'Portfolio', route: 'portfolio' },
  { label: 'Contact', route: 'contact' },
];

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`font-display text-lg font-bold tracking-tight text-white ${className}`}>
      UZONO<span className="text-accent">.</span>
      <span className="ml-1 font-normal text-slate-300">VISTUALS</span>
    </span>
  );
}

export function Navbar({ route }: { route: Route }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (to: string) => {
    setOpen(false);
    navigate(to);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-surface/95 shadow-lg shadow-black/20 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <nav className="container-site flex h-16 items-center justify-between" aria-label="Main navigation">
        <button onClick={() => go('/')} aria-label={`${site.name} home`} className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
          <Logo />
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.route}>
              <button
                onClick={() => go(`/${link.route}`)}
                aria-current={route === link.route ? 'page' : undefined}
                className={`rounded-full px-4 py-2 font-display text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  route === link.route ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`mx-auto mt-0.5 block h-0.5 rounded-full bg-accent transition-all duration-300 ${
                    route === link.route ? 'w-full' : 'w-0'
                  }`}
                />
              </button>
            </li>
          ))}
          <li className="ml-3">
            <button onClick={() => go('/contact#contact-form')} className="btn-accent !px-5 !py-2">
              Start a project
            </button>
          </li>
        </ul>

        <button
          className="rounded-lg p-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-surface/95 backdrop-blur md:hidden">
          <ul className="container-site flex flex-col gap-1 py-4">
            {links.map((link) => (
              <li key={link.route}>
                <button
                  onClick={() => go(`/${link.route}`)}
                  className={`w-full rounded-lg px-3 py-3 text-left font-display text-base transition-colors ${
                    route === link.route ? 'bg-primary/20 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li className="mt-2">
              <button onClick={() => go('/contact#contact-form')} className="btn-accent w-full">
                Start a project
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
