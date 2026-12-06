import { Award, Briefcase, Calendar, GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { usePortfolio } from '../context/usePortfolio';

export function ExperiencesSection() {
  const { data } = usePortfolio();

  return (
    <section id="experiences" className="border-t border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase">
            Background & Credentials
          </span>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-slate-950 sm:text-3xl">
            Experience, Education & Certifications
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left 7 cols: Career Timeline */}
          <div className="space-y-6 lg:col-span-7">
            <h3 className="flex items-center gap-2 text-sm font-bold tracking-wider text-slate-500 uppercase">
              <Briefcase className="h-4 w-4 text-blue-600" />
              Professional Experience
            </h3>

            <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-3.5 before:hidden before:w-px before:bg-slate-200 sm:before:block">
              {data.experience.map((job, idx) => (
                <div key={job.id} className="relative sm:pl-10">
                  <span
                    className={`absolute top-6 left-[9px] hidden h-3 w-3 rounded-full ring-4 ring-white sm:block ${
                      idx === 0 ? 'bg-teal-500' : 'bg-blue-600'
                    }`}
                  />

                  <article className="rounded-2xl border border-slate-200 bg-[#F6F8FC] p-6 transition hover:border-blue-300 hover:bg-white">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            idx === 0
                              ? 'bg-teal-100 text-teal-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {job.type}
                        </span>
                        <h4 className="font-display mt-2 text-lg font-bold text-slate-950">
                          {job.role}
                        </h4>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600">
                          <span className="text-blue-700">{job.company}</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-slate-400" />
                            {job.location}
                          </span>
                        </p>
                      </div>

                      <span className="font-mono inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600">
                        <Calendar className="h-3 w-3 text-blue-600" />
                        {job.period}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {job.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-3.5">
                      {job.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 ring-1 ring-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 cols: Certifications, Education, Leadership */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h3 className="mb-4 flex items-center gap-2 text-sm font-bold tracking-wider text-slate-500 uppercase">
                <Award className="h-4 w-4 text-blue-600" />
                Certifications
              </h3>
              <div className="space-y-3">
                {data.certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-2xl border border-slate-200 bg-[#F6F8FC] p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-900">{cert.title}</h4>
                      <span className="font-mono shrink-0 rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                        {cert.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-4 flex items-center gap-2 text-sm font-bold tracking-wider text-slate-500 uppercase">
                <GraduationCap className="h-4 w-4 text-blue-600" />
                Education
              </h3>
              <div className="space-y-3">
                {data.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-2xl border border-slate-200 bg-[#F6F8FC] p-4"
                  >
                    <span className="font-mono text-[11px] font-semibold text-blue-600">
                      {edu.period}
                    </span>
                    <h4 className="mt-1 text-sm font-bold text-slate-900">{edu.degree}</h4>
                    <p className="mt-0.5 text-xs text-slate-600">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-4 flex items-center gap-2 text-sm font-bold tracking-wider text-slate-500 uppercase">
                <ShieldCheck className="h-4 w-4 text-teal-600" />
                Leadership
              </h3>
              {data.leadership.map((item) => (
                <div
                  key={item.organization}
                  className="rounded-2xl border border-slate-200 bg-[#F6F8FC] p-4"
                >
                  <h4 className="text-sm font-bold text-slate-900">
                    {item.role} — <span className="text-blue-700">{item.organization}</span>
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
