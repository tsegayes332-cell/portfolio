import React from 'react';
import { projects } from '../data/profile';
import { ArrowUpRightIcon, GitHubIcon } from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const arrow =
  'h-4 w-4 transition-transform duration-300 ease-smooth group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5';

const ProjectLinks = ({ project }) => (
  <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
    {project.demo && (
      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-link group/link">
        Live site
        <ArrowUpRightIcon className={arrow} />
        <span className="sr-only">for {project.title} (opens in a new tab)</span>
      </a>
    )}
    {project.code && (
      <a href={project.code} target="_blank" rel="noopener noreferrer" className="text-link group/link">
        <GitHubIcon className="h-4 w-4" />
        Source code
        <ArrowUpRightIcon className={arrow} />
        <span className="sr-only">for {project.title} (opens in a new tab)</span>
      </a>
    )}
  </div>
);

const Projects = () => (
  <section id="projects" className="section">
    <div className="container-custom">
      <SectionHeading
        index="03"
        label="Projects"
        title="Selected work"
        lead="Products I designed and built end to end, from the database schema to the interface."
      />

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={(i % 2) * 120} className="h-full">
            <article className="card card-hover group flex h-full flex-col overflow-hidden">
              <a
                href={project.demo || project.code}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden="true"
                className="block overflow-hidden border-b border-line bg-surface-2"
              >
                <img
                  src={project.image}
                  alt=""
                  width="1440"
                  height="900"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-smooth group-hover:scale-[1.04]"
                />
              </a>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="font-mono text-xs text-accent">{project.type}</p>
                <h3 className="mt-1.5 text-xl font-semibold text-ink">{project.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.summary}</p>

                <ul className="mt-4 space-y-2">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-[2px] flex-shrink-0 font-mono text-xs text-accent" aria-hidden="true">
                        ▹
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {project.stack.map((tech) => (
                    <li key={tech} className="tag">{tech}</li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="border-t border-line pt-5">
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
