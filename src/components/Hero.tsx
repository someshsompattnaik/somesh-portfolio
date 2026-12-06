import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { usePortfolio } from '../context/usePortfolio';
import { LinkedInIcon } from './LinkedInIcon';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const { data } = usePortfolio();
  const { profile, metrics } = data;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="home" className="dot-pattern relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Intro & Option 1 Bio */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-600/25 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold text-teal-800">
              <span className="h-2 w-2 rounded-full bg-teal-500" />
              {profile.role} • {profile.subRole}
            </div>

            <h1 className="font-display mt-5 text-4xl leading-[1.08] font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-[54px]">
              {profile.heroHeadline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
              {profile.heroBio}
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(37,99,235,0.25)] transition hover:bg-blue-700"
              >
                Let’s Connect
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-700"
              >
                <FileText className="h-4 w-4 text-blue-600" />
                View / Save Resume
              </button>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
            </div>

            {/* Quick Contact Pills (Location, Call, Email + Copy) */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-600">
                <MapPin className="h-3.5 w-3.5 text-blue-600" />
                {profile.hometown} → {profile.location}
              </span>

              <a
                href={`tel:${profile.phone}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono font-medium text-slate-700 transition hover:border-blue-600 hover:text-blue-700"
              >
                <PhoneCall className="h-3.5 w-3.5 text-blue-600" />
                {profile.phone}
              </a>

              <div className="inline-flex items-center overflow-hidden rounded-lg border border-slate-200 bg-white">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono font-medium text-slate-700 transition hover:text-blue-700"
                >
                  <Mail className="h-3.5 w-3.5 text-blue-600" />
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex cursor-pointer items-center gap-1 border-l border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-600" />
                      <span className="text-teal-700">Copied</span>
                    </>
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Editorial Framed Portrait + Telemetry Strip */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm rounded-3xl border border-slate-200 bg-white p-3.5 shadow-[0_20px_50px_rgba(15,23,42,0.1)] lg:max-w-none">
              <div className="relative overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src={profile.portraitUrl}
                  alt={`${profile.name} — ${profile.role}`}
                  className="aspect-[4/4.5] w-full object-cover object-top"
                />
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-xl border border-white/20 bg-slate-950/80 px-4 py-3 text-white backdrop-blur-md">
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-teal-300 uppercase">
                      {profile.name}
                    </p>
                    <p className="text-xs font-semibold text-white">
                      Wazuh • Splunk • CrowdStrike • AWS
                    </p>
                  </div>
                  <ShieldCheck className="h-5 w-5 shrink-0 text-teal-400" />
                </div>
              </div>

              {/* Compact 2x2 SOC Impact Grid */}
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-slate-100 bg-[#F6F8FC] px-3.5 py-2.5"
                  >
                    <div className="font-display text-lg font-bold text-slate-900">{m.value}</div>
                    <div className="text-[11px] font-medium text-slate-500">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
