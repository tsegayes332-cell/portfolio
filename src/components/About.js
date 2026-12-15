import React from 'react';
import { about } from '../data/profile';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const About = () => (
  <section id="about" className="section">
    <div className="container-custom grid gap-8 lg:grid-cols-12 lg:gap-14">
      <SectionHeading index="01" label="About" title="Engineering software people depend on" className="lg:col-span-5" />

      <Reveal delay={150} className="lg:col-span-7">
        <div className="space-y-5 text-base leading-relaxed text-muted md:text-lg lg:pt-8">
          {about.paragraphs.map((text) => (
            <p key={text.slice(0, 24)}>{text}</p>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

export default About;
