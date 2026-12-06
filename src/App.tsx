import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PortfolioEditorModal } from './components/PortfolioEditorModal';
import { PortfolioSection } from './components/PortfolioSection';
import { ResumeModal } from './components/ResumeModal';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { PortfolioProvider } from './context/PortfolioContext';
import { usePortfolio } from './context/usePortfolio';

function PortfolioContent() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('edit') === '1' || window.location.hash === '#edit';
  });
  const { hasDraft, resetDraft } = usePortfolio();

  return (
    <div className="min-h-screen bg-[#F6F8FC] text-[#0F172A]">
      {hasDraft && (
        <div className="no-print bg-blue-600 px-4 py-2 text-center text-xs font-medium text-white">
          Previewing unsaved local edits in this browser.{' '}
          <button
            type="button"
            onClick={() => setEditorOpen(true)}
            className="ml-2 cursor-pointer underline"
          >
            Open Editor to Publish
          </button>
          {' • '}
          <button type="button" onClick={resetDraft} className="cursor-pointer underline">
            Reset
          </button>
        </div>
      )}

      <div className="no-print">
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <AboutSection />
          <PortfolioSection />
          <ServicesSection />
          <SkillsSection />
          <ExperiencesSection />
          <ContactSection />
        </main>

        <Footer
          onOpenResume={() => setResumeOpen(true)}
          onOpenEditor={() => setEditorOpen(true)}
        />
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <PortfolioEditorModal open={editorOpen} onClose={() => setEditorOpen(false)} />
    </div>
  );
}

export function App() {
  return (
    <PortfolioProvider>
      <PortfolioContent />
    </PortfolioProvider>
  );
}

export default App;
