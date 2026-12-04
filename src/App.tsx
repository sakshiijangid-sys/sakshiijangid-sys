import { useMemo, useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import {
  DEFAULT_PROFILE,
  DEFAULT_STACK_BADGES,
  ProfileConfig,
  StackBadge,
  buildStackBadgeUrl,
  generateReadmeMarkdown,
} from './readmeData';
import { ShieldBadge } from './components/ShieldBadge';

type ViewMode = 'preview' | 'markdown';
type CanvasTheme = 'dark' | 'light';

export default function App() {
  const [profile, setProfile] = useState<ProfileConfig>(DEFAULT_PROFILE);
  const [badges, setBadges] = useState<StackBadge[]>(DEFAULT_STACK_BADGES);
  const [viewMode, setViewMode] = useState<ViewMode>('preview');
  const [canvasTheme, setCanvasTheme] = useState<CanvasTheme>('dark');
  const [copied, setCopied] = useState(false);

  const markdown = useMemo(
    () => generateReadmeMarkdown(profile, badges),
    [profile, badges],
  );

  const stats = useMemo(() => {
    const lines = markdown.split('\n').length;
    const words = markdown.trim().split(/\s+/).filter(Boolean).length;
    const enabledCount = badges.filter((b) => b.enabled).length;
    return { lines, words, enabledCount };
  }, [markdown, badges]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = markdown;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'README.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setProfile(DEFAULT_PROFILE);
    setBadges(DEFAULT_STACK_BADGES);
  };

  const toggleBadge = (id: string) => {
    setBadges((prev) =>
      prev.map((badge) =>
        badge.id === id ? { ...badge, enabled: !badge.enabled } : badge,
      ),
    );
  };

  const aiBadges = badges.filter((b) => b.category === 'ai');
  const appBadges = badges.filter((b) => b.category === 'app');
  const infraBadges = badges.filter((b) => b.category === 'infra');

  const isDarkCanvas = canvasTheme === 'dark';

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#111113] flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="border-b border-zinc-200 bg-white/95 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#111113] whitespace-nowrap shrink-0"
          >
            Sakshi README Studio
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            <a
              href="#preview-canvas"
              onClick={() => setViewMode('preview')}
              className="hover:text-[#111113] transition-colors whitespace-nowrap shrink-0"
            >
              Preview
            </a>
            <a
              href="#preview-canvas"
              onClick={() => setViewMode('markdown')}
              className="hover:text-[#111113] transition-colors whitespace-nowrap shrink-0"
            >
              Markdown
            </a>
            <a
              href="#profile-controls"
              className="hover:text-[#111113] transition-colors whitespace-nowrap shrink-0"
            >
              Links
            </a>
            <a
              href="#stack-controls"
              className="hover:text-[#111113] transition-colors whitespace-nowrap shrink-0"
            >
              Stack
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#111113] hover:bg-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy README'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Asymmetric Editorial Layout */}
      <main id="top" className="flex-1 max-w-[1380px] w-full mx-auto px-6 lg:px-10 py-10 lg:py-12">
        {/* Asymmetric Intro Strip */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-zinc-200 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-zinc-500 mb-3">
              GitHub Profile Architecture · Markdown Specification
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111113] leading-[1.1] max-w-2xl [text-wrap:balance]">
              Production-grade GitHub README for Sakshi
            </h1>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4">
            <div className="flex items-center gap-4 text-xs text-zinc-600 font-mono tabular-nums">
              <span>{stats.lines} lines</span>
              <span aria-hidden="true">·</span>
              <span>{stats.words} words</span>
              <span aria-hidden="true">·</span>
              <span>{stats.enabledCount} stack badges</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#111113] bg-white border border-zinc-300 hover:border-zinc-900 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download README.md</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-600 hover:text-[#111113] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </section>

        {/* Asymmetric 4 / 8 Split Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-10 items-start">
          {/* Left Narrow Editorial Control Rail */}
          <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            <section
              id="profile-controls"
              className="bg-white border border-zinc-200 rounded-xl p-6 space-y-5"
            >
              <div>
                <h2 className="font-display text-base font-bold text-[#111113]">
                  01. Identity & Contact Links
                </h2>
                <p className="text-xs text-zinc-500 mt-1">
                  Customize header details and Shields.io contact links.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="profile-name"
                    className="block text-xs font-medium text-zinc-700 mb-1.5"
                  >
                    Display Name
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-zinc-200 rounded-lg focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-headline"
                    className="block text-xs font-medium text-zinc-700 mb-1.5"
                  >
                    Role Line
                  </label>
                  <input
                    id="profile-headline"
                    type="text"
                    value={profile.headline}
                    onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-zinc-200 rounded-lg focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-tagline"
                    className="block text-xs font-medium text-zinc-700 mb-1.5"
                  >
                    Tagline
                  </label>
                  <textarea
                    id="profile-tagline"
                    rows={2}
                    value={profile.tagline}
                    onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-zinc-200 rounded-lg focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="portfolio-label"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      Portfolio Label
                    </label>
                    <input
                      id="portfolio-label"
                      type="text"
                      value={profile.portfolioLabel}
                      onChange={(e) =>
                        setProfile({ ...profile, portfolioLabel: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs font-mono bg-[#F7F7F5] border border-zinc-200 rounded-lg focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="portfolio-url"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      Portfolio URL
                    </label>
                    <input
                      id="portfolio-url"
                      type="url"
                      value={profile.portfolioUrl}
                      onChange={(e) =>
                        setProfile({ ...profile, portfolioUrl: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs font-mono bg-[#F7F7F5] border border-zinc-200 rounded-lg focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="linkedin-url"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      LinkedIn URL
                    </label>
                    <input
                      id="linkedin-url"
                      type="url"
                      value={profile.linkedinUrl}
                      onChange={(e) =>
                        setProfile({ ...profile, linkedinUrl: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs font-mono bg-[#F7F7F5] border border-zinc-200 rounded-lg focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email-address"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="email-address"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs font-mono bg-[#F7F7F5] border border-zinc-200 rounded-lg focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="pt-1 flex items-center justify-between gap-4 border-t border-zinc-100">
                  <label
                    htmlFor="toggle-github-link"
                    className="text-xs font-medium text-zinc-700 cursor-pointer"
                  >
                    Include GitHub link
                  </label>
                  <button
                    id="toggle-github-link"
                    type="button"
                    role="switch"
                    aria-checked={profile.includeGithubLink}
                    onClick={() =>
                      setProfile({
                        ...profile,
                        includeGithubLink: !profile.includeGithubLink,
                      })
                    }
                    className={`w-10 h-6 rounded-full transition-colors p-0.5 shrink-0 ${
                      profile.includeGithubLink ? 'bg-[#2563EB]' : 'bg-zinc-300'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                        profile.includeGithubLink ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {profile.includeGithubLink ? (
                  <div>
                    <label
                      htmlFor="github-handle"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      GitHub Username
                    </label>
                    <input
                      id="github-handle"
                      type="text"
                      value={profile.githubHandle}
                      onChange={(e) =>
                        setProfile({ ...profile, githubHandle: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs font-mono bg-[#F7F7F5] border border-zinc-200 rounded-lg focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                    />
                  </div>
                ) : null}
              </div>
            </section>

            {/* Stack Badge Selector */}
            <section
              id="stack-controls"
              className="bg-white border border-zinc-200 rounded-xl p-6 space-y-5"
            >
              <div>
                <h2 className="font-display text-base font-bold text-[#111113]">
                  02. Engineering Stack Badges
                </h2>
                <p className="text-xs text-zinc-500 mt-1">
                  Toggle technologies included in the README output.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { title: 'AI & Agentic Systems', items: aiBadges },
                  { title: 'Application Engineering', items: appBadges },
                  { title: 'Data & Infrastructure', items: infraBadges },
                ]
                  .filter((group) => group.items.length > 0)
                  .map((group) => (
                  <div key={group.title} className="space-y-2">
                    <h3 className="text-xs font-semibold text-zinc-700">{group.title}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((badge) => (
                        <button
                          key={badge.id}
                          type="button"
                          onClick={() => toggleBadge(badge.id)}
                          aria-pressed={badge.enabled}
                          className={`px-2.5 py-1.5 text-[11px] font-mono font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                            badge.enabled
                              ? 'bg-[#111113] text-white border-[#111113]'
                              : 'bg-[#F7F7F5] text-zinc-500 border-zinc-200 hover:text-zinc-900'
                          }`}
                        >
                          {badge.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>

          {/* Right Wide Primary Canvas */}
          <section id="preview-canvas" className="lg:col-span-8 space-y-4">
            {/* Canvas Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-zinc-200 rounded-xl px-4 py-3">
              <div className="flex items-center gap-1 p-1 bg-[#F7F7F5] rounded-lg">
                <button
                  type="button"
                  onClick={() => setViewMode('preview')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'preview'
                      ? 'bg-white text-[#111113] shadow-xs'
                      : 'text-zinc-600 hover:text-[#111113]'
                  }`}
                >
                  Rendered Preview
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('markdown')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'markdown'
                      ? 'bg-white text-[#111113] shadow-xs'
                      : 'text-zinc-600 hover:text-[#111113]'
                  }`}
                >
                  Raw Markdown
                </button>
              </div>

              {viewMode === 'preview' ? (
                <div className="flex items-center gap-1 p-1 bg-[#F7F7F5] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setCanvasTheme('dark')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isDarkCanvas
                        ? 'bg-[#0D1117] text-white'
                        : 'text-zinc-600 hover:text-[#111113]'
                    }`}
                  >
                    GitHub Dark
                  </button>
                  <button
                    type="button"
                    onClick={() => setCanvasTheme('light')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      !isDarkCanvas
                        ? 'bg-white text-[#111113] shadow-xs'
                        : 'text-zinc-600 hover:text-[#111113]'
                    }`}
                  >
                    GitHub Light
                  </button>
                </div>
              ) : (
                <span className="text-xs font-mono text-zinc-500">README.md</span>
              )}
            </div>

            {/* Rendered GitHub README Surface or Raw Markdown */}
            {viewMode === 'markdown' ? (
              <div className="bg-[#0D1117] text-[#E6EDF3] border border-zinc-800 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3 border-b border-[#30363D] text-xs font-mono text-[#8B949E]">
                  <span>README.md</span>
                  <span>UTF-8 · GitHub Flavored Markdown</span>
                </div>
                <pre className="p-6 text-[13px] leading-relaxed font-mono overflow-x-auto whitespace-pre">
                  <code>{markdown}</code>
                </pre>
              </div>
            ) : (
              <article
                className={`rounded-xl border transition-colors p-6 sm:p-10 lg:p-12 ${
                  isDarkCanvas
                    ? 'bg-[#0D1117] text-[#E6EDF3] border-[#30363D]'
                    : 'bg-white text-[#1F2328] border-[#D0D7DE]'
                }`}
              >
                {/* Centered GitHub Profile Header */}
                <div className="text-center space-y-4 pb-8">
                  <h2
                    className={`text-3xl sm:text-4xl font-semibold tracking-tight pb-3 border-b ${
                      isDarkCanvas ? 'border-[#21262D] text-[#F0F6FC]' : 'border-[#D8DEE4] text-[#1F2328]'
                    }`}
                  >
                    {profile.name}
                  </h2>

                  <p
                    className={`text-lg sm:text-xl font-semibold pt-2 ${
                      isDarkCanvas ? 'text-[#F0F6FC]' : 'text-[#1F2328]'
                    }`}
                  >
                    {profile.headline}
                  </p>

                  <p
                    className={`text-sm sm:text-[15px] max-w-2xl mx-auto leading-relaxed ${
                      isDarkCanvas ? 'text-[#E6EDF3]' : 'text-[#1F2328]'
                    }`}
                  >
                    {profile.tagline}
                  </p>

                  <div
                    className={`flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-2 text-sm font-medium ${
                      isDarkCanvas ? 'text-[#4493F8]' : 'text-[#0969DA]'
                    }`}
                  >
                    <a
                      href={
                        profile.portfolioUrl.trim().startsWith('http')
                          ? profile.portfolioUrl.trim()
                          : `https://${profile.portfolioUrl.trim()}`
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                    >
                      {profile.portfolioLabel.trim() || 'Portfolio'}
                    </a>

                    <span
                      aria-hidden="true"
                      className={isDarkCanvas ? 'text-[#8B949E]' : 'text-[#656D76]'}
                    >
                      ·
                    </span>

                    <a
                      href={
                        profile.linkedinUrl.trim().startsWith('http')
                          ? profile.linkedinUrl.trim()
                          : `https://${profile.linkedinUrl.trim()}`
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                    >
                      LinkedIn
                    </a>

                    {profile.includeGithubLink && profile.githubHandle.trim() ? (
                      <>
                        <span
                          aria-hidden="true"
                          className={isDarkCanvas ? 'text-[#8B949E]' : 'text-[#656D76]'}
                        >
                          ·
                        </span>
                        <a
                          href={`https://github.com/${profile.githubHandle.trim()}`}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:underline"
                        >
                          GitHub
                        </a>
                      </>
                    ) : null}

                    <span
                      aria-hidden="true"
                      className={isDarkCanvas ? 'text-[#8B949E]' : 'text-[#656D76]'}
                    >
                      ·
                    </span>

                    <a
                      href={`mailto:${profile.email.trim()}`}
                      className="hover:underline"
                    >
                      Email
                    </a>
                  </div>
                </div>

                {/* About Me Section */}
                <div
                  className={`pt-6 border-t space-y-4 text-[15px] leading-7 ${
                    isDarkCanvas ? 'border-[#21262D]' : 'border-[#D8DEE4]'
                  }`}
                >
                  <h3
                    className={`text-2xl font-semibold pb-2 border-b ${
                      isDarkCanvas ? 'border-[#21262D] text-[#F0F6FC]' : 'border-[#D8DEE4] text-[#1F2328]'
                    }`}
                  >
                    About Me
                  </h3>

                  <img
                    src="/assets/aistudio/Screenshot_2026-12-04_204441_69e6a296.png"
                    alt="Hi I'm Sakshi — As a creative web developer and artist, I bring thoughtful visual care to reliable code that works for tech leads without breaking things."
                    referrerPolicy="no-referrer"
                    className={`w-full h-auto rounded-lg border ${
                      isDarkCanvas ? 'border-[#30363D]' : 'border-[#D0D7DE]'
                    }`}
                  />

                  <p>
                    If you value creative visual imagination and fluid user experience over
                    rigid, template-driven design flows, I would like to connect.
                  </p>

                  <p>I don&apos;t treat AI as a replacement for engineering.</p>

                  <p>I use AI as part of the engineering stack while still owning:</p>

                  <ul className="list-disc pl-6 space-y-1">
                    {profile.ownershipItems.map((item) => (
                      <li key={item}>
                        <strong>{item}</strong>
                      </li>
                    ))}
                  </ul>

                  <p>
                    <strong>AI can generate code.</strong> Engineering is deciding what
                    should be built, how it should work, whether it is correct, and whether
                    it deserves to reach production.
                  </p>
                </div>

                {/* Engineering Workflow Section */}
                <div
                  className={`mt-8 pt-6 border-t space-y-4 text-[15px] leading-7 ${
                    isDarkCanvas ? 'border-[#21262D]' : 'border-[#D8DEE4]'
                  }`}
                >
                  <h3
                    className={`text-2xl font-semibold pb-2 border-b ${
                      isDarkCanvas ? 'border-[#21262D] text-[#F0F6FC]' : 'border-[#D8DEE4] text-[#1F2328]'
                    }`}
                  >
                    Engineering Workflow
                  </h3>

                  <p>
                    My workflow is built around <strong>AI orchestration</strong>, not blind
                    generation.
                  </p>

                  <pre
                    className={`p-4 rounded-md font-mono text-[13px] leading-6 overflow-x-auto ${
                      isDarkCanvas
                        ? 'bg-[#161B22] text-[#E6EDF3]'
                        : 'bg-[#F6F8FA] text-[#1F2328]'
                    }`}
                  >
                    <code>{profile.workflowSteps.join('\n        ↓\n')}</code>
                  </pre>

                  <p>
                    The goal is not to generate more code.
                    <br />
                    The goal is to <strong>ship better software faster</strong> without
                    giving up engineering judgment.
                  </p>

                  <p>
                    A beautiful architecture nobody uses is not automatically better than a
                    boring system serving thousands of people reliably.
                    <br />
                    Likewise, an application is not valuable simply because it contains an
                    LLM — it should solve a problem.
                  </p>

                  <p>
                    <strong>Build things. Ship them. Let real users decide.</strong>
                    <br />
                    This is the only metric that truly matters.
                  </p>
                </div>

                {/* Engineering Stack Section */}
                {stats.enabledCount > 0 ? (
                  <div
                    className={`mt-8 pt-6 border-t space-y-6 ${
                      isDarkCanvas ? 'border-[#21262D]' : 'border-[#D8DEE4]'
                    }`}
                  >
                    <h3
                      className={`text-2xl font-semibold pb-2 border-b ${
                        isDarkCanvas
                          ? 'border-[#21262D] text-[#F0F6FC]'
                          : 'border-[#D8DEE4] text-[#1F2328]'
                      }`}
                    >
                      Engineering Stack
                    </h3>

                    {[
                      { title: 'AI & Agentic Systems', list: aiBadges.filter((b) => b.enabled) },
                      {
                        title: 'Application Engineering',
                        list: appBadges.filter((b) => b.enabled),
                      },
                      {
                        title: 'Data & Infrastructure',
                        list: infraBadges.filter((b) => b.enabled),
                      },
                    ]
                      .filter((g) => g.list.length > 0)
                      .map((group) => (
                        <div key={group.title} className="space-y-3">
                          <h4
                            className={`text-lg font-semibold ${
                              isDarkCanvas ? 'text-[#F0F6FC]' : 'text-[#1F2328]'
                            }`}
                          >
                            {group.title}
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {group.list.map((badge) => (
                              <ShieldBadge
                                key={badge.id}
                                src={buildStackBadgeUrl(badge)}
                                alt={badge.label}
                                rightText={badge.label}
                                rightBg={`#${badge.bgHex}`}
                                rightTextColor={`#${badge.textHex}`}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                  </div>
                ) : null}
              </article>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
