"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers3 } from "lucide-react";
import { projects } from "@/data/projects";

const PROJECTS_PER_PAGE = 3;

const Projects = () => {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);

  const visibleProjects = useMemo(() => {
    const start = page * PROJECTS_PER_PAGE;
    return projects.slice(start, start + PROJECTS_PER_PAGE);
  }, [page]);

  return (
    <section id="projects" className="w-full px-6 py-8 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 text-center sm:mb-8">
          <p className="section-kicker">Selected work</p>
          <h2 className="section-heading">A few things I&apos;ve brought to life.</h2>
          <p className="section-description">
            Real-world ideas, built with care. Explore a selection of products
            and experiments I&apos;ve worked on.
          </p>
        </div>

        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 text-xs text-slate-400">
            <Layers3 aria-hidden="true" className="h-4 w-4 text-emerald-200" />
            <span>{String(projects.length).padStart(2, "0")} projects</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="min-w-12 text-center font-mono text-xs text-slate-400" aria-live="polite">
              {String(page + 1).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(current - 1, 0))}
              disabled={page === 0}
              aria-label="Previous projects"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-emerald-200/30 hover:text-emerald-100 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPage((current) => Math.min(current + 1, totalPages - 1))}
              disabled={page === totalPages - 1}
              aria-label="Next projects"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-emerald-200/30 hover:text-emerald-100 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <article key={project.title} className="project-card group">
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-gradient-to-br ${project.gradient} opacity-[0.13] blur-3xl transition duration-500 group-hover:opacity-25`}
              />
              <div className="relative">
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.14em] text-emerald-100/55">
                    0{page * PROJECTS_PER_PAGE + index + 1}
                  </span>
                  <span className="rounded-full border border-white/[0.08] px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.14em] text-slate-400">
                    {project.category ?? "Featured work"}
                  </span>
                </div>
                <h3 className="text-xl font-semibold tracking-[-0.03em] text-white sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {project.description}
                </p>
              </div>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-7 inline-flex w-fit items-center gap-2 text-sm font-medium text-emerald-100 transition group-hover:text-white"
              >
                {project.linkType === "demo" ? "Live demo" : "GitHub repo"}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
