import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { site } from '@/lib/site-data';
import { PageHero } from '@/components/PageHero';

type Status = 'idle' | 'sending' | 'success' | 'error';

interface FormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const emptyForm: FormFields = { name: '', email: '', subject: '', message: '' };

export function Contact() {
  const [form, setForm] = useState<FormFields>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormFields>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState<string | null>(null);

  const set = (field: keyof FormFields) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [field]: event.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };

  const validate = (): boolean => {
    const next: Partial<FormFields> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    else if (form.name.trim().length > 120) next.name = 'Name must be 120 characters or fewer.';
    if (!form.email.trim()) next.email = 'Please enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (!form.subject.trim()) next.subject = 'Please enter a subject.';
    else if (form.subject.trim().length > 200) next.subject = 'Subject must be 200 characters or fewer.';
    if (!form.message.trim()) next.message = 'Please enter your message.';
    else if (form.message.trim().length > 5000) next.message = 'Message must be 5000 characters or fewer.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setServerError(null);
    if (!validate()) return;
    setStatus('sending');
    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });
    if (error) {
      setServerError('Something went wrong sending your message. Please try again in a moment.');
      setStatus('error');
      return;
    }
    setStatus('success');
    setForm(emptyForm);
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-surface px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
      hasError ? 'border-red-500/70 focus:ring-red-500/60' : 'border-white/15 focus:border-accent focus:ring-accent/50'
    }`;

  return (
    <>
      <PageHero
        label="Contact"
        title="Let's create something extraordinary."
        description={`Based in ${site.location}. Send us a message and we'll get back to you — or reach us directly through the details below.`}
      />

      <section className="container-site grid gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_1.2fr]">
        {/* Contact info */}
        <div>
          <p className="section-label">Get in touch</p>
          <h2 className="font-display text-2xl font-bold text-white">Contact details</h2>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className="font-display text-sm uppercase tracking-widest text-slate-400">Location</dt>
              <dd className="mt-1 text-white">{site.location}</dd>
            </div>
            <div>
              <dt className="font-display text-sm uppercase tracking-widest text-slate-400">Email</dt>
              <dd className="mt-1">
                {site.contactEmail ? (
                  <a href={`mailto:${site.contactEmail}`} className="text-white transition-colors hover:text-accent">
                    {site.contactEmail}
                  </a>
                ) : (
                  <span className="italic text-slate-500">Email address coming soon — use the form meanwhile</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="font-display text-sm uppercase tracking-widest text-slate-400">Phone</dt>
              <dd className="mt-1">
                {site.contactPhone ? (
                  <a href={`tel:${site.contactPhone.replace(/\s/g, '')}`} className="text-white transition-colors hover:text-accent">
                    {site.contactPhone}
                  </a>
                ) : (
                  <span className="italic text-slate-500">Phone number coming soon</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="font-display text-sm uppercase tracking-widest text-slate-400">Social</dt>
              <dd className="mt-1 space-y-1">
                {site.socials.map((social) => (
                  <p key={social.label} className="text-slate-300">
                    {social.label} —{' '}
                    {social.url ? (
                      <a href={social.url} target="_blank" rel="noreferrer" className="text-white hover:text-accent">
                        {social.handle}
                      </a>
                    ) : (
                      <span className="italic text-slate-500">coming soon</span>
                    )}
                  </p>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        {/* Form */}
        <div id="contact-form" className="card scroll-mt-24 p-8 sm:p-10">
          {status === 'success' ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center" role="status">
              <CheckCircle2 className="h-14 w-14 text-green-400" aria-hidden="true" />
              <h2 className="mt-5 font-display text-2xl font-bold text-white">Message sent</h2>
              <p className="mt-3 max-w-sm text-slate-300">
                Thank you for reaching out. We&apos;ve received your message and will get back to you soon.
              </p>
              <button onClick={() => setStatus('idle')} className="btn-outline mt-8">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h2 className="font-display text-2xl font-bold text-white">Send us a message</h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block font-display text-sm text-slate-300">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={set('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={inputClass(Boolean(errors.name))}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p id="name-error" role="alert" className="mt-1.5 text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block font-display text-sm text-slate-300">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={set('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={inputClass(Boolean(errors.email))}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="subject" className="mb-2 block font-display text-sm text-slate-300">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={set('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  className={inputClass(Boolean(errors.subject))}
                  placeholder="What's this about?"
                />
                {errors.subject && (
                  <p id="subject-error" role="alert" className="mt-1.5 text-xs text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>
              <div className="mt-5">
                <label htmlFor="message" className="mb-2 block font-display text-sm text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={set('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`${inputClass(Boolean(errors.message))} resize-y`}
                  placeholder="Tell us about your project..."
                />
                {errors.message && (
                  <p id="message-error" role="alert" className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === 'error' && serverError && (
                <div role="alert" className="mt-5 flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  {serverError}
                </div>
              )}

              <button type="submit" disabled={status === 'sending'} className="btn-primary mt-8 w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending...
                  </>
                ) : (
                  <>
                    Send message <Send className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Privacy & terms placeholders */}
      <section className="border-t border-white/10 bg-surface-raised/50 py-14">
        <div className="container-site grid gap-10 md:grid-cols-2" id="privacy">
          <div>
            <h2 className="font-display text-lg font-medium text-white">Privacy Policy</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Placeholder — the studio's privacy policy will be published here. Messages sent through this form are
              stored securely and used only to respond to your enquiry.
            </p>
          </div>
          <div id="terms">
            <h2 className="font-display text-lg font-medium text-white">Terms of Service</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Placeholder — the studio's terms of service will be published here before launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
