import { CloudCog, Radar, ShieldAlert, Workflow } from 'lucide-react';
import type { ReactNode } from 'react';
import { usePortfolio } from '../context/usePortfolio';

const icons: Record<string, ReactNode> = {
  'soc-monitoring': <Radar className="h-5 w-5 text-blue-600" />,
  'incident-response': <ShieldAlert className="h-5 w-5 text-teal-600" />,
  'siem-soar': <Workflow className="h-5 w-5 text-indigo-600" />,
  'cloud-vuln': <CloudCog className="h-5 w-5 text-sky-600" />,
};

export function ServicesSection() {
  const { data } = usePortfolio();

  return (
    <section id="services" className="border-t border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase">
            Core Capabilities
          </span>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-slate-950 sm:text-3xl">
            How I protect enterprise & cloud environments
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {data.capabilities.map((cap) => (
            <div
              key={cap.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-[#F6F8FC] p-5 transition hover:border-blue-300 hover:bg-white hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-2xs ring-1 ring-slate-200/80">
                  {icons[cap.id]}
                </span>
                <span className="font-mono rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 ring-1 ring-blue-100">
                  {cap.metric}
                </span>
              </div>

              <h3 className="font-display mt-4 text-base font-bold text-slate-900">{cap.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{cap.description}</p>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {cap.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono rounded-md bg-white px-2 py-0.5 text-[10px] font-medium text-slate-700 ring-1 ring-slate-200"
                  >
                    {tool}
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
