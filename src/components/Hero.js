import React from 'react';
import { profile, hero, about } from '../data/profile';
import { ArrowRightIcon, DownloadIcon, GitHubIcon, MailIcon } from './Icons';
import Reveal from './Reveal';

const Hero = () => (
  <section id="top" className="relative isolate overflow-hidden pt-32 pb-8 md:pt-40 md:pb-12">
    {/* Line grid that fades out towards the edges */}
    <div
      aria-hidden="true"
      className="bg-grid pointer-events-none absolute inset-0 -z-10 [-webkit-mask-image:radial-gradient(80%_70%_at_50%_0%,#000_35%,transparent_100%)] [mask-image:radial-gradient(80%_70%_at_50%_0%,#000_35%,transparent_100%)]"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_50%_at_85%_0%,rgb(var(--accent)/0.10),transparent_70%)]"
    />

    <div className="container-custom">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          {profile.openToWork && (
            <Reveal>
              <p className="inline-flex items-center gap-2.5 font-mono text-xs text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Open to new opportunities
              </p>
            </Reveal>
          )}

          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl lg:leading-[1.05]">
              {profile.name}
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="cursor mt-5 max-w-xl text-xl font-medium leading-snug text-ink-2 sm:text-2xl">
              {hero.headline}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="btn-primary group">
                View my work
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover:translate-x-1" />
              </a>
              <a href={profile.resume} download className="btn-secondary">
                <DownloadIcon />
                Download CV
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[13px] text-muted">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-ink"
              >
                <GitHubIcon className="h-4 w-4" />
                {profile.githubHandle}
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-ink"
              >
                <MailIcon className="h-4 w-4" />
                {profile.email}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="lg:col-span-5">
          <div className="card card-hover overflow-hidden !rounded-2xl">
            <div className="flex items-center gap-3 border-b border-line bg-surface-2/50 px-4 py-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span className="font-mono text-xs text-subtle">introduction.md</span>
            </div>
            <div className="p-6 sm:p-7">
              <p className="font-mono text-sm text-accent"># Introduction</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted sm:text-base">{hero.intro}</p>
              <dl className="mt-6 divide-y divide-line border-t border-line">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="grid grid-cols-3 gap-4 py-3.5 text-sm">
                    <dt className="font-mono text-xs leading-5 text-subtle">{fact.label.toLowerCase()}</dt>
                    <dd className="col-span-2 font-medium text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Hero;
