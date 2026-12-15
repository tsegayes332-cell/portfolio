import React from 'react';
import Reveal from './Reveal';

const SectionHeading = ({ index, label, title, lead, className = '' }) => (
  <Reveal className={className}>
    <p className="eyebrow">
      <span className="text-subtle">{index}.</span> {label}
    </p>
    <h2 className="section-title">{title}</h2>
    {lead && <p className="section-lead">{lead}</p>}
  </Reveal>
);

export default SectionHeading;
