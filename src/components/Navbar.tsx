import { FileText, Menu, Radar, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
  onOpenResume: () => void;
}

const navLinks = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'portfolio', label: 'Projects', href: '#portfolio' },
  { id: 'services', label: 'Capabilities', href: '#services' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experiences', label: 'Experience', href: '#experiences' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const sections = ['home', ...navLinks.map((l) => l.id)];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 130;
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="no-print sticky top-3 z-40 mx-auto max-w-6xl px-4">
      <div className="flex h-16 items-center justify-between rounded-2xl border border-slate-200/90 bg-white/85 px-4 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl sm:px-5">
        <a href="#home" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-teal-400 transition-transform group-hover:scale-105">
            <Radar className="h-5 w-5" />
          </span>
          <div className="leading-tight whitespace-nowrap">
            <span className="font-display block text-sm font-bold tracking-tight text-slate-900 sm:text-base">
              Somesh Pattnaik
            </span>
            <span className="font-mono block text-[10px] font-medium text-blue-600 uppercase">
              SOC & Threat Defense
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-700"
          >
            <FileText className="h-3.5 w-3.5 text-blue-600" />
            Resume PDF
          </button>
          <a
            href="#contact"
            className="inline-flex items-center whitespace-nowrap rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-600"
          >
            Connect
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="mt-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl lg:hidden">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-3 py-2 text-sm font-medium ${
                  activeId === item.id
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex-1 cursor-pointer rounded-xl border border-slate-300 py-2 text-center text-xs font-semibold text-slate-800"
              >
                Resume PDF
              </button>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-xl bg-slate-900 py-2 text-center text-xs font-semibold text-white"
              >
                Connect
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
