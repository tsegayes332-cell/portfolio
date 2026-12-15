import React from 'react';
import { skills } from '../data/profile';
import Reveal from './Reveal';

const Skills = () => (
  <section id="skills" className="section">
    <div className="container-custom">
      <Reveal>
        <p className="eyebrow">Skills</p>
        <h2 className="section-title">Tools I work with</h2>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6">
        {skills.map((row, i) => (
          <Reveal
            key={row.group}
            delay={i === 0 ? 0 : ((i - 1) % 2) * 100}
            className={`h-full ${i === 0 ? 'md:col-span-2' : ''}`}
          >
            <div className="card card-hover h-full p-6">
              <h3 className="text-sm font-semibold text-slate-900">{row.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {row.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg bg-slate-50 px-3 py-1.5 text-sm text-slate-700 ring-1 ring-slate-900/5 transition-colors duration-300 hover:bg-primary/5 hover:text-primary hover:ring-primary/20"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
