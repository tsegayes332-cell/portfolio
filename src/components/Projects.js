import React from 'react';
import { projects, moreProjects } from '../data/profile';
import { ExternalIcon, GitHubIcon } from './Icons';

const ProjectLinks = ({ project }) => (
  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
    {project.demo && (
      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-link">
        Live site
        <ExternalIcon className="h-3.5 w-3.5" />
        <span className="sr-only">for {project.title} (opens in a new tab)</span>
      </a>
    )}
    {project.code && (
      <a href={project.code} target="_blank" rel="noopener noreferrer" className="text-link">
        <GitHubIcon className="h-4 w-4" />
        Source code
        <span className="sr-only">for {project.title} (opens in a new tab)</span>
      </a>
    )}
  </div>
);

const Projects = () => (
  <section id="projects" className="section border-t border-slate-200">
    <div className="container-custom">
      <p className="eyebrow">Projects</p>
      <h2 className="section-title">Selected work</h2>
      <p className="section-lead">
        Products I designed and built end to end, from the database schema to the interface.
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg hover:shadow-slate-900/5"
          >
            <a
              href={project.demo || project.code}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              className="block overflow-hidden border-b border-slate-200 bg-slate-100"
            >
              <img
                src={project.image}
                alt=""
                width="1440"
                height="900"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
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
        ))}
      </div>

      <h3 className="mt-16 text-lg font-semibold text-slate-900">More projects</h3>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {moreProjects.map((project) => (
          <article key={project.title} className="flex flex-col rounded-xl border border-slate-200 p-6">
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
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
