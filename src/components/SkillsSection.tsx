import {
  Activity,
  Cloud,
  Cpu,
  Database,
  Laptop,
  Radar,
  Workflow,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { usePortfolio } from '../context/usePortfolio';

const categoryIcons: Record<string, ReactNode> = {
  siem: <Database className="h-4 w-4 text-blue-600" />,
  edr: <Laptop className="h-4 w-4 text-teal-600" />,
  soar: <Workflow className="h-4 w-4 text-indigo-600" />,
  cloud: <Cloud className="h-4 w-4 text-sky-600" />,
  intel: <Radar className="h-4 w-4 text-amber-600" />,
  secops: <Activity className="h-4 w-4 text-rose-600" />,
  scripting: <Cpu className="h-4 w-4 text-violet-600" />,
};

export function SkillsSection() {
  const { data } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? data.skillCategories
      : data.skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="border-t border-slate-200/80 bg-[#F6F8FC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase">
              Technical Stack
            </span>
            <h2 className="font-display mt-1.5 text-2xl font-bold text-slate-950 sm:text-3xl">
              Tools & Defensive Frameworks
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                activeCategory === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-700'
              }`}
            >
              All ({data.skillCategories.length})
            </button>
            {data.skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  activeCategory === cat.id
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-700'
                }`}
              >
                {cat.shortTitle}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition hover:border-blue-300"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                  {categoryIcons[cat.id]}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">{cat.title}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{cat.description}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-200 bg-[#F6F8FC] px-2.5 py-1 text-xs font-medium text-slate-800 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
