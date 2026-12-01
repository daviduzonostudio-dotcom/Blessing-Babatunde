import { Target, Eye } from 'lucide-react';
import { navigate } from '@/lib/router';
import { teamRoles, values, site } from '@/lib/site-data';
import { PageHero } from '@/components/PageHero';
import { ServiceIcon } from '@/components/ServiceIcon';

export function About() {
  return (
    <>
      <PageHero
        label="About us"
        title="A creative studio built on ideas, craft, and technology."
        description={`Based in ${site.location}, ${site.name} is a multimedia creative studio focused on transforming ideas into compelling visual experiences.`}
      />

      {/* Overview */}
      <section className="container-site py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="section-label">Who we are</p>
            <h2 className="font-display text-3xl font-bold leading-tight text-white">The studio</h2>
            <p className="mt-5 leading-relaxed text-slate-300">{site.description}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="card p-7">
              <Target className="h-8 w-8 text-accent" aria-hidden="true" />
              <h3 className="mt-4 font-display text-lg font-medium text-white">Our mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                To turn every client&apos;s idea into a visual experience that connects, communicates, and endures.
              </p>
            </div>
            <div className="card p-7">
              <Eye className="h-8 w-8 text-accent" aria-hidden="true" />
              <h3 className="mt-4 font-display text-lg font-medium text-white">Our vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                To be the creative studio where design, technology, and storytelling meet without compromise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-surface-raised/50 py-20 sm:py-24">
        <div className="container-site">
          <p className="section-label">What drives us</p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Our values</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="card p-7">
                <ServiceIcon name={value.icon} className="h-7 w-7 text-primary-light" />
                <h3 className="mt-4 font-display text-base font-medium text-white">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{value.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team structure */}
      <section className="container-site py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-label">The people</p>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">How we&apos;re structured</h2>
          </div>
          <p className="max-w-sm text-sm italic text-slate-400">
            These are the roles that make up our studio — proposed structure, not named employees.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {teamRoles.map((role) => (
            <div key={role.title} className="card flex items-start gap-5 p-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <ServiceIcon name={role.icon} className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-base font-medium text-white">{role.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{role.summary}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <button onClick={() => navigate('/contact#contact-form')} className="btn-primary">
            Work with the studio
          </button>
        </div>
      </section>
    </>
  );
}
