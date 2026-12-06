import { ArrowUpRight, CheckCircle2, ExternalLink, FolderGit2, GitBranch } from 'lucide-react';
import { usePortfolio } from '../context/usePortfolio';

export function PortfolioSection() {
  const { data } = usePortfolio();
  const featured = data.projects.find((p) => p.featured) ?? data.projects[0];
  const secondary = data.projects.filter((p) => p.id !== featured?.id);

  return (
    <section id="portfolio" className="border-t border-slate-200/80 bg-[#F6F8FC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase">
              Selected Work
            </span>
            <h2 className="font-display mt-1.5 text-2xl font-bold text-slate-950 sm:text-3xl">
              Projects & Detection Case Studies
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-500 sm:text-sm">
            Real engineering and SOC automation systems—add or edit cards live in the Site Editor
            or{' '}
            <code className="font-mono rounded bg-white px-1.5 py-0.5 text-xs text-blue-700 ring-1 ring-slate-200">
              src/data/portfolio.json
            </code>
            .
          </p>
        </div>

        {/* Featured Project Spotlight Card */}
        <article className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
          <div className="grid lg:grid-cols-12">
            <div className="flex items-center justify-center bg-slate-950 p-4 sm:p-6 lg:col-span-6">
              <div className="w-full overflow-hidden rounded-2xl border border-slate-800 shadow-2xl">
                <img
                  src={featured.image}
                  alt={`${featured.title} — ${featured.subtitle}`}
                  className="aspect-video w-full object-cover"
                />
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Featured • {featured.category}
                </span>
                <span className="font-mono text-xs text-slate-500">{featured.period}</span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-bold text-slate-950">
                {featured.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-blue-600">{featured.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{featured.summary}</p>

              <div className="mt-4 rounded-xl border border-slate-200 bg-[#F6F8FC] p-3.5 text-xs leading-relaxed text-slate-600">
                <strong className="font-semibold text-slate-900">Problem Solved: </strong>
                {featured.problem}
              </div>

              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {featured.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {featured.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(featured.liveUrl || featured.repoUrl) && (
                <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
                  {featured.liveUrl && (
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {featured.repoUrl && (
                    <a
                      href={featured.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-700"
                    >
                      <GitBranch className="h-3.5 w-3.5 text-blue-600" />
                      Source Code
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </article>

        {/* Secondary Engineering Case Study Cards */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {secondary.map((project) => (
            <article
              key={project.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              <div className="aspect-video overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.subtitle}`}
                  className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-blue-600 uppercase">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">{project.period}</span>
                </div>

                <h3 className="font-display mt-2 text-xl font-bold text-slate-950">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-slate-500">{project.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{project.summary}</p>

                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {project.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {(project.liveUrl || project.repoUrl) && (
                    <div className="mt-3 flex flex-wrap gap-3 pt-1 text-xs font-semibold">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700"
                        >
                          Live Demo
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-700"
                        >
                          <GitBranch className="h-3.5 w-3.5" />
                          Repo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-4 text-xs text-slate-600 sm:text-sm">
          <span className="inline-flex items-center gap-2">
            <FolderGit2 className="h-4 w-4 text-blue-600" />
            Interested in a deeper walkthrough of Intrusense or my SIEM detection rules?
          </span>
          <a
            href="#contact"
            className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700"
          >
            Request a technical walkthrough
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
