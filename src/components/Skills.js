import React from 'react';
import { skills } from '../data/profile';

const Skills = () => (
  <section id="skills" className="section border-t border-slate-200 bg-slate-50">
    <div className="container-custom">
      <p className="eyebrow">Skills</p>
      <h2 className="section-title">Tools I work with</h2>

      <dl className="mt-12 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {skills.map((row) => (
          <div key={row.group} className="grid gap-3 px-6 py-5 sm:grid-cols-12 sm:gap-6 sm:px-8">
            <dt className="text-sm font-semibold text-slate-900 sm:col-span-3 sm:pt-0.5">{row.group}</dt>
            <dd className="sm:col-span-9">
              <ul className="flex flex-wrap gap-2">
                {row.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-sm text-slate-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Skills;
