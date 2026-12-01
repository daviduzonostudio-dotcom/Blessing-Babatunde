import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { navigate } from '@/lib/router';
import { portfolioProjects } from '@/lib/site-data';
import { PageHero } from '@/components/PageHero';

export function Portfolio() {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(portfolioProjects.map((p) => p.category)))],
    []
  );
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<typeof portfolioProjects[number] | null>(null);

  const visible = filter === 'All' ? portfolioProjects : portfolioProjects.filter((p) => p.category === filter);

  return (
    <>
      <PageHero
        label="Portfolio"
        title="Work that shows how we think."
        description="A look at our creative directions and capabilities. These are proposed project concepts that illustrate what we do — not completed client work."
      />

      <section className="container-site py-16 sm:py-20">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              aria-pressed={filter === category}
              className={`rounded-full px-5 py-2 font-display text-sm transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                filter === category
                  ? 'bg-primary text-white shadow-[0_0_24px_rgba(75,29,255,0.4)]'
                  : 'border border-white/15 text-slate-300 hover:border-accent hover:text-accent'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="mt-16 text-center text-slate-400">No projects in this category yet.</p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <button
                key={project.slug}
                onClick={() => setSelected(project)}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-surface-raised text-left transition-colors hover:border-primary/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={`Concept preview for ${project.title}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-ink-dark/80 px-3 py-1 font-display text-xs uppercase tracking-widest text-accent backdrop-blur">
                    {project.category}
                  </span>
                </div>
                <div className="p-6">
                  <h2 className="font-display text-lg font-medium text-white">{project.title}</h2>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">{project.description}</p>
                  <span className="mt-4 inline-block font-display text-sm text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    View project →
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Project detail modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} project details`}
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-surface-raised"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative">
              <img src={selected.image} alt={`Concept preview for ${selected.title}`} className="aspect-[16/8] w-full object-cover" />
              <button
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 rounded-full bg-ink-dark/80 p-2 text-white transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-8 sm:p-10">
              <p className="section-label">{selected.category}</p>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{selected.title}</h2>
              <p className="mt-4 leading-relaxed text-slate-300">{selected.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                    {tag}
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl border border-accent/30 bg-accent/10 p-4 text-sm text-accent-light">
                Concept project — this is a proposed creative direction, not completed client work.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button onClick={() => { setSelected(null); navigate('/contact#contact-form'); }} className="btn-primary">
                  Start a similar project
                </button>
                <button onClick={() => { setSelected(null); navigate('/services'); }} className="btn-outline">
                  See related services
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
