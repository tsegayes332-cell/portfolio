import React from 'react';
import { experience } from '../data/profile';
import Reveal from './Reveal';

const Experience = () => (
  <section id="experience" className="section">
    <div className="container-custom">
      <Reveal>
        <p className="eyebrow">Experience</p>
        <h2 className="section-title">Where I've worked</h2>
      </Reveal>

      <ol className="relative mt-12 space-y-8 before:absolute before:bottom-6 before:left-[7px] before:top-6 before:w-px before:bg-gradient-to-b before:from-primary/40 before:via-slate-200 before:to-transparent">
        {experience.map((job, i) => (
          <Reveal as="li" key={job.company} delay={i * 120} className="relative pl-9 md:pl-12">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-7 h-[15px] w-[15px] rounded-full border-[3px] border-slate-50 ring-1 ${
                i === 0 ? 'bg-primary ring-primary/40' : 'bg-slate-300 ring-slate-300'
              }`}
            />
            <div className="card card-hover grid gap-5 p-6 sm:p-8 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-4">
                <p className="text-sm font-medium text-slate-500">{job.period}</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">{job.role}</h3>
                <p className="text-sm font-medium text-primary">{job.company}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {job.stack.map((tech) => (
                    <li key={tech} className="tag">{tech}</li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-8">
                {job.summary && <p className="font-medium text-slate-900">{job.summary}</p>}
                <ul className={`space-y-2.5 ${job.summary ? 'mt-3' : ''}`}>
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                      <span className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
