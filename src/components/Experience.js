import React from 'react';
import { experience } from '../data/profile';

const Experience = () => (
  <section id="experience" className="section border-t border-slate-200 bg-slate-50">
    <div className="container-custom">
      <p className="eyebrow">Experience</p>
      <h2 className="section-title">Where I've worked</h2>

      <ol className="mt-12 space-y-6">
        {experience.map((job) => (
          <li
            key={job.company}
            className="grid gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 md:grid-cols-12 md:gap-8"
          >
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
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
