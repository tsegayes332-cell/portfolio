import React from 'react';
import { profile, hero, highlights, about } from '../data/profile';
import { ArrowRightIcon, DownloadIcon, GitHubIcon, MailIcon } from './Icons';
import Reveal from './Reveal';

const Hero = () => (
  <section id="top" className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_85%_0%,rgba(37,99,235,0.10),transparent_70%),radial-gradient(45%_45%_at_0%_15%,rgba(14,165,233,0.07),transparent_70%)]"
    />
    <div className="container-custom">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          {profile.openToWork && (
            <Reveal>
              <p className="inline-flex items-center gap-2 text-sm font-medium text-slate-600">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Open to new opportunities
              </p>
            </Reveal>
          )}

          <Reveal delay={80}>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-[1.05]">
              {profile.name}
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-xl text-xl font-medium leading-snug text-slate-700 sm:text-2xl">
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
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-slate-900"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-slate-900"
              >
                <MailIcon className="h-4 w-4" />
                {profile.email}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="lg:col-span-5">
          <div className="card card-hover !rounded-3xl p-7 sm:p-8">
            <p className="eyebrow">Introduction</p>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600 sm:text-base">{hero.intro}</p>
            <dl className="mt-6 divide-y divide-slate-100 border-t border-slate-100">
              {about.facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-3 gap-4 py-3.5 text-sm">
                  <dt className="text-slate-500">{fact.label}</dt>
                  <dd className="col-span-2 font-medium text-slate-900">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 md:mt-24 lg:grid-cols-4">
        {highlights.map((item, i) => (
          <Reveal key={item.label} delay={i * 90} className="card flex flex-col-reverse justify-end p-5 sm:p-6">
            <dt className="mt-1 text-sm leading-snug text-slate-600">{item.label}</dt>
            <dd className="text-3xl font-bold tracking-tight text-slate-900">{item.value}</dd>
          </Reveal>
        ))}
      </dl>
    </div>
  </section>
);

export default Hero;
