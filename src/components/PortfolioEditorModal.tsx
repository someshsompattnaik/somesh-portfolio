import {
  Check,
  Copy,
  Download,
  Plus,
  RotateCcw,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { usePortfolio } from '../context/usePortfolio';
import type { ExperienceItem, PortfolioProject } from '../data/portfolio';

interface PortfolioEditorModalProps {
  open: boolean;
  onClose: () => void;
}

type EditorTab = 'profile' | 'projects' | 'experience' | 'publish';

const GH_CONFIG_KEY = 'somesh_portfolio_gh_config_v1';

interface GhConfig {
  repo: string;
  branch: string;
  token: string;
}

function loadGhConfig(): GhConfig {
  try {
    const raw = localStorage.getItem(GH_CONFIG_KEY);
    if (raw) return JSON.parse(raw) as GhConfig;
  } catch {
    // Ignore invalid storage
  }
  return { repo: '', branch: 'main', token: '' };
}

function toBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

export function PortfolioEditorModal({ open, onClose }: PortfolioEditorModalProps) {
  const { data, hasDraft, updateData, resetDraft } = usePortfolio();
  const [tab, setTab] = useState<EditorTab>('profile');
  const [copiedJson, setCopiedJson] = useState(false);

  const [ghConfig, setGhConfig] = useState<GhConfig>(loadGhConfig);
  const [publishing, setPublishing] = useState(false);
  const [publishStatus, setPublishStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  if (!open) return null;

  const updateProfile = (field: keyof typeof data.profile, value: string | string[]) => {
    updateData({
      ...data,
      profile: {
        ...data.profile,
        [field]: value,
      },
    });
  };

  const addProject = () => {
    const newProject: PortfolioProject = {
      id: `project-${Date.now()}`,
      title: 'New Security Project',
      subtitle: 'Short Technical Subtitle',
      category: 'Detection Engineering',
      period: '2026',
      featured: false,
      image: '/images/project-detection-lab.jpg',
      summary: 'Describe the problem, architecture, and impact of this project.',
      problem: 'What security gap or challenge did this address?',
      highlights: ['Key technical highlight or measurable outcome'],
      stack: ['Wazuh', 'Python'],
      repoUrl: '',
      liveUrl: '',
    };
    updateData({ ...data, projects: [...data.projects, newProject] });
  };

  const updateProject = (index: number, patch: Partial<PortfolioProject>) => {
    const next = data.projects.map((p, i) => (i === index ? { ...p, ...patch } : p));
    updateData({ ...data, projects: next });
  };

  const removeProject = (index: number) => {
    updateData({
      ...data,
      projects: data.projects.filter((_, i) => i !== index),
    });
  };

  const addExperience = () => {
    const nextItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: 'New Security Role',
      company: 'Organization Name',
      location: 'City, Country',
      period: '2026 – Present',
      type: 'Full-Time',
      highlights: ['Describe key security impact and metrics.'],
      tags: ['SIEM', 'SOC'],
    };
    updateData({ ...data, experience: [nextItem, ...data.experience] });
  };

  const updateExperience = (index: number, patch: Partial<ExperienceItem>) => {
    const next = data.experience.map((e, i) => (i === index ? { ...e, ...patch } : e));
    updateData({ ...data, experience: next });
  };

  const removeExperience = (index: number) => {
    updateData({
      ...data,
      experience: data.experience.filter((_, i) => i !== index),
    });
  };

  const jsonOutput = JSON.stringify(data, null, 2);

  const handleCopyJson = async () => {
    await navigator.clipboard.writeText(jsonOutput);
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([jsonOutput], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const saveGhConfig = (next: GhConfig) => {
    setGhConfig(next);
    try {
      localStorage.setItem(GH_CONFIG_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handlePublishToGitHub = async () => {
    if (!ghConfig.repo.trim() || !ghConfig.token.trim()) {
      setPublishStatus({ ok: false, msg: 'Enter your GitHub repo (owner/repo) and token first.' });
      return;
    }

    setPublishing(true);
    setPublishStatus(null);
    const apiBase = `https://api.github.com/repos/${ghConfig.repo.trim()}/contents/src/data/portfolio.json`;
    const headers = {
      Authorization: `Bearer ${ghConfig.token.trim()}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    };

    try {
      const getRes = await fetch(`${apiBase}?ref=${encodeURIComponent(ghConfig.branch || 'main')}`, {
        headers,
      });
      if (!getRes.ok) {
        throw new Error(`Could not read src/data/portfolio.json (${getRes.status})`);
      }
      const fileInfo = (await getRes.json()) as { sha: string };

      const putRes = await fetch(apiBase, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          message: 'chore: update portfolio content via live editor',
          content: toBase64Utf8(jsonOutput + '\n'),
          sha: fileInfo.sha,
          branch: ghConfig.branch || 'main',
        }),
      });

      if (!putRes.ok) {
        const errBody = await putRes.text();
        throw new Error(`GitHub update failed (${putRes.status}): ${errBody.slice(0, 140)}`);
      }

      setPublishStatus({
        ok: true,
        msg: 'Committed to GitHub! Vercel will rebuild and publish your live changes in ~30–60s.',
      });
    } catch (err) {
      setPublishStatus({
        ok: false,
        msg: err instanceof Error ? err.message : 'Failed to publish to GitHub.',
      });
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Live Portfolio Editor"
    >
      <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-950">
              Live Portfolio Editor
            </h2>
            <p className="text-xs text-slate-500">
              Changes preview instantly in your browser. Publish to GitHub to update Vercel for
              everyone.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {hasDraft && (
              <button
                type="button"
                onClick={resetDraft}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Draft
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close editor"
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white p-1.5 text-slate-600 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1 border-b border-slate-200 bg-white px-5 pt-3">
          {(
            [
              ['profile', 'Profile & Links'],
              ['projects', `Projects (${data.projects.length})`],
              ['experience', 'Experience & Skills'],
              ['publish', 'Publish to Vercel'],
            ] as [EditorTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`cursor-pointer rounded-t-lg border-b-2 px-4 py-2 text-xs font-semibold transition ${
                tab === id
                  ? 'border-blue-600 text-blue-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="max-h-[68vh] overflow-y-auto p-5 sm:p-6">
          {tab === 'profile' && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Full Name</label>
                <input
                  value={data.profile.name}
                  onChange={(e) => updateProfile('name', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Role</label>
                <input
                  value={data.profile.role}
                  onChange={(e) => updateProfile('role', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Email</label>
                <input
                  value={data.profile.email}
                  onChange={(e) => updateProfile('email', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Phone</label>
                <input
                  value={data.profile.phone}
                  onChange={(e) => updateProfile('phone', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">LinkedIn URL</label>
                <input
                  value={data.profile.linkedinUrl}
                  onChange={(e) => updateProfile('linkedinUrl', e.target.value)}
                  placeholder="https://www.linkedin.com/in/your-handle"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Formspree Endpoint (Optional)
                </label>
                <input
                  value={data.profile.formspreeEndpoint}
                  onChange={(e) => updateProfile('formspreeEndpoint', e.target.value)}
                  placeholder="https://formspree.io/f/xxxxxxxx"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700">Hero Headline</label>
                <input
                  value={data.profile.heroHeadline}
                  onChange={(e) => updateProfile('heroHeadline', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700">Hero Bio</label>
                <textarea
                  rows={3}
                  value={data.profile.heroBio}
                  onChange={(e) => updateProfile('heroBio', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700">
                  About Paragraphs (blank line separates paragraphs)
                </label>
                <textarea
                  rows={5}
                  value={data.profile.aboutParagraphs.join('\n\n')}
                  onChange={(e) =>
                    updateProfile(
                      'aboutParagraphs',
                      e.target.value
                        .split(/\n\s*\n/)
                        .map((s) => s.trim())
                        .filter(Boolean),
                    )
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
          )}

          {tab === 'projects' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-600">
                  Add new projects or edit existing cards live.
                </p>
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Project
                </button>
              </div>

              {data.projects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-blue-700">
                      Project #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeProject(idx)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      value={proj.title}
                      onChange={(e) => updateProject(idx, { title: e.target.value })}
                      placeholder="Project Title"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold"
                    />
                    <input
                      value={proj.subtitle}
                      onChange={(e) => updateProject(idx, { subtitle: e.target.value })}
                      placeholder="Subtitle"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                    />
                    <input
                      value={proj.category}
                      onChange={(e) => updateProject(idx, { category: e.target.value })}
                      placeholder="Category"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                    <input
                      value={proj.period}
                      onChange={(e) => updateProject(idx, { period: e.target.value })}
                      placeholder="Period (e.g. Jan 2026)"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                    <input
                      value={proj.repoUrl ?? ''}
                      onChange={(e) => updateProject(idx, { repoUrl: e.target.value })}
                      placeholder="GitHub Repo URL (optional)"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                    <input
                      value={proj.liveUrl ?? ''}
                      onChange={(e) => updateProject(idx, { liveUrl: e.target.value })}
                      placeholder="Live Demo URL (optional)"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={proj.summary}
                    onChange={(e) => updateProject(idx, { summary: e.target.value })}
                    placeholder="Project summary"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  />

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600">
                        Highlights (one per line)
                      </label>
                      <textarea
                        rows={3}
                        value={proj.highlights.join('\n')}
                        onChange={(e) =>
                          updateProject(idx, {
                            highlights: e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600">
                        Tech Stack (comma separated)
                      </label>
                      <input
                        value={proj.stack.join(', ')}
                        onChange={(e) =>
                          updateProject(idx, {
                            stack: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                      />
                      <label className="mt-2.5 block text-[11px] font-semibold text-slate-600">
                        Image Path / URL
                      </label>
                      <input
                        value={proj.image}
                        onChange={(e) => updateProject(idx, { image: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'experience' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-600">Update work roles or add new positions.</p>
                <button
                  type="button"
                  onClick={addExperience}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Experience
                </button>
              </div>

              {data.experience.map((exp, idx) => (
                <div
                  key={exp.id}
                  className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-blue-700">{exp.role}</span>
                    <button
                      type="button"
                      onClick={() => removeExperience(idx)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      value={exp.role}
                      onChange={(e) => updateExperience(idx, { role: e.target.value })}
                      placeholder="Role"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
                    />
                    <input
                      value={exp.company}
                      onChange={(e) => updateExperience(idx, { company: e.target.value })}
                      placeholder="Company"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                    <input
                      value={exp.location}
                      onChange={(e) => updateExperience(idx, { location: e.target.value })}
                      placeholder="Location"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                    <input
                      value={exp.period}
                      onChange={(e) => updateExperience(idx, { period: e.target.value })}
                      placeholder="Period"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600">
                      Bullet Points (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={exp.highlights.join('\n')}
                      onChange={(e) =>
                        updateExperience(idx, {
                          highlights: e.target.value
                            .split('\n')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'publish' && (
            <div className="space-y-6">
              {/* Direct GitHub -> Vercel Publisher */}
              <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-5">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Option 1: Publish Directly to Live Vercel Site (via GitHub)
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Commits your updated <code className="font-mono">src/data/portfolio.json</code>{' '}
                  directly to GitHub, triggering Vercel to auto-rebuild in ~30–60s. Your token is
                  saved only in this browser&apos;s <code className="font-mono">localStorage</code>.
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700">
                      GitHub Repo (owner/repo)
                    </label>
                    <input
                      value={ghConfig.repo}
                      onChange={(e) => saveGhConfig({ ...ghConfig, repo: e.target.value })}
                      placeholder="somesh/somesh-portfolio"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700">Branch</label>
                    <input
                      value={ghConfig.branch}
                      onChange={(e) => saveGhConfig({ ...ghConfig, branch: e.target.value })}
                      placeholder="main"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700">
                      GitHub Personal Access Token
                    </label>
                    <input
                      type="password"
                      value={ghConfig.token}
                      onChange={(e) => saveGhConfig({ ...ghConfig, token: e.target.value })}
                      placeholder="github_pat_..."
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={publishing}
                    onClick={handlePublishToGitHub}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                  >
                    <UploadCloud className="h-4 w-4" />
                    {publishing ? 'Publishing...' : 'Publish Live to GitHub'}
                  </button>

                  {publishStatus && (
                    <span
                      className={`text-xs font-semibold ${
                        publishStatus.ok ? 'text-teal-700' : 'text-rose-600'
                      }`}
                    >
                      {publishStatus.msg}
                    </span>
                  )}
                </div>
              </div>

              {/* Manual Export Fallback */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Option 2: Export Updated portfolio.json
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Download or copy the JSON below and replace{' '}
                  <code className="font-mono">src/data/portfolio.json</code> on GitHub.com.
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download portfolio.json
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-blue-600"
                  >
                    {copiedJson ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-teal-600" />
                        Copied JSON
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy JSON
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
