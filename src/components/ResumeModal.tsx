import { Printer, X } from 'lucide-react';
import { usePortfolio } from '../context/usePortfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { data } = usePortfolio();
  if (!open) return null;

  const { profile, experience, skillCategories, projects, certifications, education, leadership } =
    data;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
    >
      <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-300 bg-white text-slate-900 shadow-2xl">
        {/* Modal Toolbar (hidden when printing) */}
        <div className="no-print flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3">
          <span className="text-xs font-semibold text-slate-600">
            ATS-Ready Resume View — {profile.name}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white p-1.5 text-slate-600 transition hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clean Printable Resume Sheet */}
        <div className="p-6 text-[13px] leading-relaxed sm:p-10">
          <header className="border-b-2 border-slate-900 pb-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 uppercase">
              {profile.name}
            </h2>
            <p className="mt-0.5 text-sm font-semibold text-blue-700">
              {profile.role} | Security Operations Center (SOC) Analyst
            </p>
            <p className="mt-1.5 text-xs text-slate-600">
              {profile.location} • {profile.phone} • {profile.email}
            </p>
          </header>

          <section className="mt-4">
            <h3 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Professional Summary
            </h3>
            <p className="mt-2 text-slate-700">{profile.resumeSummary}</p>
          </section>

          <section className="mt-4">
            <h3 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Technical Skills
            </h3>
            <ul className="mt-2 space-y-1 text-slate-700">
              {skillCategories.map((cat) => (
                <li key={cat.id}>
                  <strong className="text-slate-900">{cat.title}:</strong> {cat.skills.join(', ')}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-4">
            <h3 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Professional Experience
            </h3>
            <div className="mt-2 space-y-3">
              {experience.map((job) => (
                <div key={job.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <strong className="text-slate-950">
                      {job.role} — {job.company}, {job.location}
                    </strong>
                    <span className="text-xs font-medium text-slate-600">{job.period}</span>
                  </div>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-700">
                    {job.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-4">
            <h3 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Projects
            </h3>
            <div className="mt-2 space-y-2.5">
              {projects.slice(0, 1).map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <strong className="text-slate-950">{proj.title}</strong>
                    <span className="text-xs font-medium text-slate-600">{proj.period}</span>
                  </div>
                  <p className="text-xs text-slate-600">{proj.stack.join(' • ')}</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-700">
                    {proj.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <section>
              <h3 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
                Certifications
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
                {certifications.map((cert) => (
                  <li key={cert.title}>
                    {cert.title} — <span className="text-slate-500">{cert.issuer}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
                Education
              </h3>
              <ul className="mt-2 space-y-1.5 text-slate-700">
                {education.map((edu) => (
                  <li key={edu.degree}>
                    <strong className="text-slate-900">{edu.degree}</strong>
                    <div className="text-xs text-slate-600">
                      {edu.institution} ({edu.period})
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="mt-4">
            <h3 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Leadership & Extracurricular Activities
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
              {leadership.map((item) => (
                <li key={item.organization}>
                  <strong className="text-slate-900">
                    {item.role}, {item.organization}:
                  </strong>{' '}
                  {item.description}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
