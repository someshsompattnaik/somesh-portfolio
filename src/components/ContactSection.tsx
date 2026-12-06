import { Check, Copy, Mail, MapPin, PhoneCall, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { usePortfolio } from '../context/usePortfolio';
import { LinkedInIcon } from './LinkedInIcon';

export function ContactSection() {
  const { data } = usePortfolio();
  const { profile } = data;
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Full-Time SOC / Security Role');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);

    if (profile.formspreeEndpoint) {
      try {
        const res = await fetch(profile.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, inquiryType, message }),
        });
        if (res.ok) {
          setSubmitted(true);
          setSending(false);
          return;
        }
      } catch {
        // Fallback to mailto below
      }
    }

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${inquiryType} — ${name}`);
    const body = encodeURIComponent(
      `Hi Somesh,\n\nName: ${name}\nEmail: ${email}\nInquiry Type: ${inquiryType}\n\nMessage:\n${message}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setSending(false);
  };

  return (
    <section id="contact" className="border-t border-slate-200/80 bg-[#F6F8FC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-slate-950 p-6 text-white shadow-2xl sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Direct Executive Contact Details */}
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-semibold tracking-widest text-teal-400 uppercase">
                Get In Touch
              </span>
              <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
                Grab a coffee with me—let’s talk security.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Connecting from LinkedIn or reviewing my resume? Whether it’s SOC roles, threat
                hunting, or collaboration—reach out directly by email, phone, or a quick message.
              </p>

              <div className="mt-8 space-y-3">
                <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 text-sm font-medium text-white transition hover:text-blue-400"
                  >
                    <Mail className="h-4 w-4 text-blue-400" />
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs text-slate-300 transition hover:border-blue-500 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-teal-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-blue-400" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`tel:${profile.phone}`}
                  className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm font-medium text-white transition hover:border-blue-500"
                >
                  <PhoneCall className="h-4 w-4 text-blue-400" />
                  {profile.phone}
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-blue-500/40 bg-blue-600/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-600/25"
                >
                  <span className="flex items-center gap-3">
                    <LinkedInIcon className="h-4 w-4 text-blue-400" />
                    Connect on LinkedIn
                  </span>
                  <span className="font-mono text-xs text-blue-300">Open →</span>
                </a>

                <div className="flex items-center gap-3 px-1 pt-2 text-xs text-slate-400">
                  <MapPin className="h-4 w-4 text-teal-400" />
                  Based in {profile.location} • Originally from {profile.hometown}
                </div>
              </div>
            </div>

            {/* Right: Inquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-7"
              >
                <h3 className="font-display text-lg font-bold text-white">Send a Quick Message</h3>
                <p className="mt-1 text-xs text-slate-400">
                  Opens a pre-filled email (or posts directly if a Formspree endpoint is added).
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter / Hiring Manager"
                      className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-type"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-type"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option>Full-Time SOC / Security Role</option>
                    <option>SIEM / Detection Engineering Consulting</option>
                    <option>Incident Response / Threat Hunting</option>
                    <option>General Networking / Collaboration</option>
                  </select>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, team context, or security challenge..."
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {sending ? 'Sending...' : 'Send Message'}
                  </button>

                  {submitted && (
                    <span className="text-xs font-medium text-teal-400">
                      Inquiry ready! Email client opened or message dispatched.
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
