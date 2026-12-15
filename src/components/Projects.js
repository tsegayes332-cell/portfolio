import React from 'react';
import { projects, moreProjects } from '../data/profile';
import { ArrowUpRightIcon, GitHubIcon } from './Icons';
import Reveal from './Reveal';

const ProjectLinks = ({ project }) => (
  <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
    {project.demo && (
      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-link group/link">
        Live site
        <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        <span className="sr-only">for {project.title} (opens in a new tab)</span>
      </a>
    )}
    {project.code && (
      <a href={project.code} target="_blank" rel="noopener noreferrer" className="text-link group/link">
        <GitHubIcon className="h-4 w-4" />
        Source code
        <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        <span className="sr-only">for {project.title} (opens in a new tab)</span>
      </a>
    )}
  </div>
);

const Projects = () => (
  <section id="projects" className="section">
    <div className="container-custom">
      <Reveal>
        <p className="eyebrow">Projects</p>
        <h2 className="section-title">Selected work</h2>
        <p className="section-lead">
          Products I designed and built end to end, from the database schema to the interface.
        </p>
      </Reveal>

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
                className="block overflow-hidden bg-slate-100"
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
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{project.type}</p>
                <h3 className="mt-1.5 text-xl font-semibold text-slate-900">{project.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{project.summary}</p>

                <ul className="mt-4 space-y-2">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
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
                  <div className="border-t border-slate-100 pt-5">
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="mt-20 text-lg font-semibold text-slate-900">More projects</h3>
      </Reveal>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {moreProjects.map((project, i) => (
          <Reveal key={project.title} delay={i * 120} className="h-full">
            <article className="card card-hover flex h-full flex-col p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{project.type}</p>
              <h4 className="mt-1.5 text-lg font-semibold text-slate-900">{project.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                {project.stack.map((tech) => (
                  <li key={tech} className="tag">{tech}</li>
                ))}
              </ul>
              <div className="mt-auto pt-5">
                <ProjectLinks project={project} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
