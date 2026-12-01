import { Mail, MapPin, Phone } from 'lucide-react';
import { navigate } from '@/lib/router';
import { site } from '@/lib/site-data';
import { Logo } from '@/components/Navbar';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink-dark">
      <div className="container-site grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            {site.tagline} A multimedia creative studio for brands, businesses, and individuals.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="font-display text-sm font-medium uppercase tracking-widest text-white">Explore</h2>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <button
                  onClick={() => navigate(link.to)}
                  className="text-sm text-slate-400 transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-medium uppercase tracking-widest text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              {site.location}
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              {site.contactEmail ? (
                <a href={`mailto:${site.contactEmail}`} className="transition-colors hover:text-accent">
                  {site.contactEmail}
                </a>
              ) : (
                <span className="italic text-slate-500">Email coming soon</span>
              )}
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              {site.contactPhone ? (
                <a href={`tel:${site.contactPhone.replace(/\s/g, '')}`} className="transition-colors hover:text-accent">
                  {site.contactPhone}
                </a>
              ) : (
                <span className="italic text-slate-500">Phone coming soon</span>
              )}
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-medium uppercase tracking-widest text-white">Social</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            {site.socials.map((social) => (
              <li key={social.label}>
                {social.url ? (
                  <a href={social.url} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
                    {social.label} — {social.handle}
                  </a>
                ) : (
                  <span>
                    {social.label} — <span className="italic text-slate-500">coming soon</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-500 sm:flex-row">
          <p>© {year} {site.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <button onClick={() => navigate('/contact#privacy')} className="transition-colors hover:text-accent">
              Privacy Policy
            </button>
            <button onClick={() => navigate('/contact#terms')} className="transition-colors hover:text-accent">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
