import { Camera, Flag, GraduationCap, MapPin, Terminal } from 'lucide-react';
import { usePortfolio } from '../context/usePortfolio';

export function AboutSection() {
  const { data } = usePortfolio();
  const { profile } = data;

  return (
    <section id="about" className="border-t border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase">
              About Me
            </span>
            <h2 className="font-display mt-1.5 text-2xl font-bold text-slate-950 sm:text-3xl">
              {profile.aboutHeading}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <MapPin className="h-4 w-4 text-blue-600" />
            {profile.hometown} → {profile.location}
          </span>
        </div>

        {/* 12-col Editorial Bento Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Narrative Card (Option 2 + Option 3) */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#F6F8FC] p-7 sm:p-8 lg:col-span-7">
            <div className="space-y-4 text-[15px] leading-relaxed text-slate-700 sm:text-base">
              {profile.aboutParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="mt-7 grid gap-3 border-t border-slate-200/90 pt-6 sm:grid-cols-3">
              <div className="rounded-xl bg-white p-3.5 shadow-2xs">
                <p className="font-mono text-[11px] font-semibold text-blue-600 uppercase">
                  Origin & Base
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-900">
                  Angul → Ahmedabad
                </p>
              </div>
              <div className="rounded-xl bg-white p-3.5 shadow-2xs">
                <p className="font-mono text-[11px] font-semibold text-blue-600 uppercase">
                  Education
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-slate-900">
                  <GraduationCap className="h-3.5 w-3.5 text-teal-600" />
                  B.Tech CSE (2025)
                </p>
              </div>
              <div className="rounded-xl bg-white p-3.5 shadow-2xs">
                <p className="font-mono text-[11px] font-semibold text-blue-600 uppercase">
                  Current Role
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-900">
                  SOC Analyst @ Infopercept
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Lab Photo + Beyond the SOC Bento */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <img
                src={profile.aboutImageUrl}
                alt="Home security lab and dual-monitor SOC workstation with camera"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="flex items-center justify-between px-5 py-3.5 text-xs text-slate-600">
                <span className="font-medium text-slate-800">Home Security Lab & Desk</span>
                <span className="font-mono text-[11px] text-blue-600">SIEM • CTFs • Camera</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center">
                <Flag className="mx-auto h-5 w-5 text-blue-600" />
                <p className="mt-2 text-xs font-bold text-slate-900">CTFs</p>
                <p className="mt-0.5 text-[11px] text-slate-500">Attack & defense</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center">
                <Terminal className="mx-auto h-5 w-5 text-teal-600" />
                <p className="mt-2 text-xs font-bold text-slate-900">Home Labs</p>
                <p className="mt-0.5 text-[11px] text-slate-500">Detection tuning</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center">
                <Camera className="mx-auto h-5 w-5 text-indigo-600" />
                <p className="mt-2 text-xs font-bold text-slate-900">Photography</p>
                <p className="mt-0.5 text-[11px] text-slate-500">Visual storytelling</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
