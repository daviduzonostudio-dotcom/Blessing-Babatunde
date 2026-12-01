import { ArrowRight, Check } from 'lucide-react';
import { navigate } from '@/lib/router';
import { services } from '@/lib/site-data';
import { PageHero } from '@/components/PageHero';
import { ServiceIcon } from '@/components/ServiceIcon';

export function Services() {
  return (
    <>
      <PageHero
        label="Services"
        title="Everything your brand needs to look and feel extraordinary."
        description="Seven focused creative services — from 3D visualization to full website builds — delivered end to end by one studio."
      />

      <section className="container-site py-20 sm:py-24">
        <div className="flex flex-col gap-6">
          {services.map((service, index) => (
            <article key={service.slug} className="card group p-8 hover:border-primary/50 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
                <div className="flex items-center gap-5">
                  <span className="font-display text-4xl font-bold text-white/10" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary-light transition-colors group-hover:bg-primary group-hover:text-white">
                    <ServiceIcon name={service.icon} className="h-7 w-7" />
                  </div>
                </div>
                <div>
                  <h2 className="font-display text-xl font-medium text-white sm:text-2xl">{service.title}</h2>
                  <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">{service.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                      >
                        <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => navigate('/contact#contact-form')}
                  className="btn-outline shrink-0 self-start lg:self-center"
                  aria-label={`Start a ${service.title} project`}
                >
                  Enquire <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-16 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-[130px]" />
        <div className="container-site relative text-center">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Not sure where to start?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Tell us your goal and we&apos;ll recommend the right mix of services to get you there.
          </p>
          <button onClick={() => navigate('/contact#contact-form')} className="btn-accent mt-7">
            Talk to us <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </>
  );
}
