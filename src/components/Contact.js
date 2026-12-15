import React, { useState } from 'react';
import { profile } from '../data/profile';
import { GitHubIcon, MailIcon, PhoneIcon, PinIcon } from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const emptyForm = { name: '', email: '', subject: '', message: '' };

const contactRows = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
  { label: 'Phone', value: profile.phone, href: profile.phoneHref, Icon: PhoneIcon },
  { label: 'GitHub', value: profile.githubHandle, href: profile.github, Icon: GitHubIcon, external: true },
  { label: 'Location', value: profile.location, href: null, Icon: PinIcon },
];

const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  // idle | sending | sent | mailto | error
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const openEmailApp = () => {
    const subject = form.subject || `Message from ${form.name} via your portfolio`;
    const body = `${form.message}\n\n${form.name}\n${form.email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('mailto');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (e.target.botcheck.checked) return;

    if (!profile.web3formsKey) {
      openEmailApp();
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          from_name: 'Portfolio contact form',
          subject: form.subject || `New message from ${form.name}`,
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Request failed');
      setStatus('sent');
      setForm(emptyForm);
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container-custom grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            index="05"
            label="Contact"
            title="Let's work together"
            lead="I'm open to full-time roles and freelance projects. Send a message here or reach me directly."
          />

          <Reveal as="ul" delay={100} className="mt-8 space-y-4">
            {contactRows.map(({ label, value, href, Icon, external }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-surface text-muted shadow-soft ring-1 ring-line dark:shadow-none">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <div className="text-sm">
                  <p className="font-mono text-xs text-subtle">{label.toLowerCase()}</p>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="font-medium text-ink transition-colors duration-300 hover:text-accent"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="font-medium text-ink">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </Reveal>
        </div>

        <Reveal delay={150} className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="card p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-ink-2">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-ink-2">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="field"
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-ink-2">
                Subject <span className="font-normal text-subtle">(optional)</span>
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Job opportunity, project inquiry…"
                className="field"
              />
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-ink-2">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={6}
                className="field resize-y"
              />
            </div>

            {/* Spam trap: hidden from people, bots tend to tick it. */}
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

            <button type="submit" disabled={status === 'sending'} className="btn-primary mt-6 w-full disabled:opacity-60">
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>

            <div aria-live="polite" className="text-sm">
              {status === 'sent' && (
                <p className="mt-4 rounded-xl bg-emerald-500/10 px-4 py-3 text-emerald-700 dark:text-emerald-300">
                  Thanks, your message has been sent. I'll get back to you soon.
                </p>
              )}
              {status === 'mailto' && (
                <p className="mt-4 rounded-xl bg-surface-2 px-4 py-3 text-ink-2">
                  Your email app should open with the message filled in. If nothing happened, email me at{' '}
                  <a href={`mailto:${profile.email}`} className="font-medium text-accent underline">
                    {profile.email}
                  </a>
                  .
                </p>
              )}
              {status === 'error' && (
                <p className="mt-4 rounded-xl bg-red-500/10 px-4 py-3 text-red-700 dark:text-red-300">
                  Sorry, the message couldn't be sent. Please email me at{' '}
                  <a href={`mailto:${profile.email}`} className="font-medium underline">
                    {profile.email}
                  </a>
                  .
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
