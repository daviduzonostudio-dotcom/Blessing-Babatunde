import { ArrowRight, Sparkles } from 'lucide-react';
import { navigate } from '@/lib/router';
import { capabilities, portfolioProjects, services, site } from '@/lib/site-data';
import { ServiceIcon } from '@/components/ServiceIcon';
import type { LucideIcon } from 'lucide-react';
import { Building2, Clapperboard, MonitorSmartphone, Palette, PenTool, Lamp } from 'lucide-react';

const iconCycle: LucideIcon[] = [Building2, Lamp, PenTool, Palette, Clapperboard, MonitorSmartphone];

export function Home() {
  const featured = services.slice(0, 6);
  const projects = portfolioProjects.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-ink-dark">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-primary/40 blur-[140px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-accent/25 blur-[140px]" />
        <div className="container-site relative py-28">
          <div className="max-w-3xl animate-fade-up">
            <p className="section-label">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Multimedia Creative Studio
            </p>
            <h1 className="font-display text-5xl font-bold leading-[1.1] text-white sm:text-6xl lg:text-7xl">
              Creative ideas.
              <br />
              <span className="bg-gradient-to-r from-primary-light via-accent to-primary-light bg-clip-text text-transparent">
                Extraordinary visuals.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              We transform ideas into compelling visual experiences — design, technology, and storytelling for brands, businesses, and individuals.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <button onClick={() => navigate('/contact#contact-form')} className="btn-primary">
                Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button onClick={() => navigate('/portfolio')} className="btn-outline">
                See our work
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <section aria-hidden="true" className="overflow-hidden border-y border-white/10 bg-surface py-5">
        <div className="flex w-max animate-marquee gap-10">
          {[...capabilities, ...capabilities].map((capability, index) => (
            <span key={index} className="flex items-center gap-3 whitespace-nowrap font-display text-sm uppercase tracking-[0.2em] text-slate-400">
              {(() => {
                const Icon = iconCycle[index % iconCycle.length];
                return <Icon className="h-4 w-4 text-accent" />;
              })()}
              {capability}
            </span>
          ))}
        </div>
      </section>

      {/* Intro */}
      <section className="container-site py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="section-label">The Studio</p>
            <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              Design, technology, and storytelling — in one studio.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">{site.description}</p>
        </div>
      </section>

      {/* Featured services */}
      <section className="bg-surface-raised/50 py-20 sm:py-28">
        <div className="container-site">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="section-label">What we do</p>
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Featured services</h2>
            </div>
            <button onClick={() => navigate('/services')} className="btn-outline">
              All services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((service) => (
              <article key={service.slug} className="card group p-7 hover:border-primary/50">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary-light transition-colors group-hover:bg-primary group-hover:text-white">
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-medium text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{service.short}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section className="container-site py-20 sm:py-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-label">Selected work</p>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Concept projects</h2>
            <p className="mt-2 text-sm text-slate-400">Proposed project concepts — not completed client work.</p>
          </div>
          <button onClick={() => navigate('/portfolio')} className="btn-outline">
            View portfolio <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <button
              key={project.slug}
              onClick={() => navigate('/portfolio')}
              className="group relative overflow-hidden rounded-2xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <img
                src={project.image}
                alt={`Concept preview for ${project.title}`}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-dark via-ink-dark/40 to-transparent" />
              <div className="absolute bottom-0 p-6">
                <p className="font-display text-xs uppercase tracking-widest text-accent">{project.category}</p>
                <h3 className="mt-1 font-display text-lg font-medium text-white">{project.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-ink py-20 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-[140px]" />
        <div className="container-site relative text-center">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
            Have an idea? Let&apos;s make it extraordinary.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            Tell us about your project and we&apos;ll help you bring it to life — from first sketch to final delivery.
          </p>
          <button onClick={() => navigate('/contact#contact-form')} className="btn-accent mt-8">
            Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </>
  );
}
