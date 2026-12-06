import { Pencil, Radar } from 'lucide-react';
import { usePortfolio } from '../context/usePortfolio';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onOpenResume: () => void;
  onOpenEditor: () => void;
}

export function Footer({ onOpenResume, onOpenEditor }: FooterProps) {
  const { data } = usePortfolio();
  const { profile } = data;

  return (
    <footer className="no-print border-t border-slate-200 bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2">
          <Radar className="h-4 w-4 text-blue-600" />
          <span>
            © {CURRENT_YEAR} {profile.name} • {profile.location}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-medium text-slate-600">
          <a href="#about" className="transition hover:text-blue-600">
            About
          </a>
          <a href="#portfolio" className="transition hover:text-blue-600">
            Projects
          </a>
          <a href="#skills" className="transition hover:text-blue-600">
            Skills
          </a>
          <a href="#experiences" className="transition hover:text-blue-600">
            Experience
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="cursor-pointer transition hover:text-blue-600"
          >
            Resume PDF
          </button>
          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-600 transition hover:border-blue-500 hover:text-blue-600"
          >
            <Pencil className="h-3 w-3" />
            Edit Site
          </button>
        </div>
      </div>
    </footer>
  );
}
