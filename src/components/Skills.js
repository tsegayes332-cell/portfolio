import React from 'react';
import { skills } from '../data/profile';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const Skills = () => (
  <section id="skills" className="section">
    <div className="container-custom">
      <SectionHeading index="04" label="Skills" title="Tools I work with" />

      <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6">
        {skills.map((row, i) => (
          <Reveal
            key={row.group}
            delay={i === 0 ? 0 : ((i - 1) % 2) * 100}
            className={`h-full ${i === 0 ? 'md:col-span-2' : ''}`}
          >
            <div className="card card-hover h-full p-6">
              <h3 className="text-sm font-semibold text-ink">{row.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {row.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg bg-surface-2/60 px-3 py-1.5 font-mono text-[13px] text-ink-2 ring-1 ring-line transition-colors duration-300 hover:text-accent hover:ring-accent/40"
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
