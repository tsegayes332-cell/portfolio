import React from 'react';
import { experience } from '../data/profile';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const Experience = () => (
  <section id="experience" className="section">
    <div className="container-custom">
      <SectionHeading index="02" label="Experience" title="Where I've worked" />

      <ol className="relative mt-12 space-y-8 before:absolute before:bottom-6 before:left-[7px] before:top-6 before:w-px before:bg-gradient-to-b before:from-primary/50 before:via-line before:to-transparent">
        {experience.map((job, i) => (
          <Reveal as="li" key={job.company} delay={i * 120} className="relative pl-9 md:pl-12">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-7 h-[15px] w-[15px] rounded-full border-[3px] border-page ring-1 ${
                i === 0 ? 'bg-primary ring-primary/50' : 'bg-subtle ring-subtle/50'
              }`}
            />
            <div className="card card-hover grid gap-5 p-6 sm:p-8 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-4">
                <p className="font-mono text-xs text-subtle">{job.period}</p>
                <h3 className="mt-1.5 text-lg font-semibold text-ink">{job.role}</h3>
                <p className="text-sm font-medium text-accent">{job.company}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {job.stack.map((tech) => (
                    <li key={tech} className="tag">{tech}</li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-8">
                {job.summary && <p className="font-medium text-ink">{job.summary}</p>}
                <ul className={`space-y-2.5 ${job.summary ? 'mt-3' : ''}`}>
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                      <span className="mt-[3px] flex-shrink-0 font-mono text-xs text-accent" aria-hidden="true">
                        ▹
                      </span>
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
