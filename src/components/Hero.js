import React from 'react';
import { profile, hero, highlights, projects } from '../data/profile';
import { ArrowRightIcon, DownloadIcon, GitHubIcon, MailIcon } from './Icons';

const featured = projects[0];

const Hero = () => (
  <section id="top" className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-slate-50 to-white"
    />
    <div className="container-custom">
      <div className="grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          {profile.openToWork && (
            <p className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to new opportunities
            </p>
          )}

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
            {profile.name}
          </h1>
          <p className="mt-4 text-xl font-medium leading-snug text-slate-700 sm:text-2xl">
            {hero.headline}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">{hero.intro}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary">
              View my work
              <ArrowRightIcon />
            </a>
            <a href={profile.resume} download className="btn-secondary">
              <DownloadIcon />
              Download CV
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5 text-sm text-slate-500">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-slate-900"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-slate-900">
              <MailIcon className="h-4 w-4" />
              {profile.email}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <a
            href={featured.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
            aria-label={`Open the live ${featured.title} site`}
          >
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10 transition-transform duration-300 group-hover:-translate-y-1">
              <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                </div>
                <div className="flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-xs text-slate-500 ring-1 ring-slate-200">
                  {featured.demo.replace('https://', '')}
                </div>
              </div>
              <img
                src={featured.image}
                alt={`${featured.title} homepage`}
                width="1440"
                height="900"
                className="block aspect-[16/10] w-full object-cover"
              />
            </div>
          </a>
          <p className="mt-4 text-sm text-slate-500">
            <span className="font-semibold text-slate-900">Featured: {featured.title}</span> · {featured.type}
          </p>
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:mt-24 lg:grid-cols-4">
        {highlights.map((item) => (
          <div key={item.label} className="flex flex-col-reverse justify-end bg-white p-5 sm:p-6">
            <dt className="mt-1 text-sm leading-snug text-slate-600">{item.label}</dt>
            <dd className="text-3xl font-bold tracking-tight text-slate-900">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Hero;
