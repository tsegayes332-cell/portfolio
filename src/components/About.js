import React from 'react';
import { about } from '../data/profile';

const About = () => (
  <section id="about" className="section border-t border-slate-200">
    <div className="container-custom grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="eyebrow">About</p>
        <h2 className="section-title">Engineering software people depend on</h2>
        <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-600 md:text-lg">
          {about.paragraphs.map((text) => (
            <p key={text.slice(0, 24)}>{text}</p>
          ))}
        </div>
      </div>

      <aside className="lg:col-span-5 lg:pl-8">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
          <h3 className="text-sm font-semibold text-slate-900">At a glance</h3>
          <dl className="mt-4 divide-y divide-slate-200">
            {about.facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-3 gap-4 py-3.5 text-sm">
                <dt className="text-slate-500">{fact.label}</dt>
                <dd className="col-span-2 font-medium text-slate-900">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </aside>
    </div>
  </section>
);

export default About;
