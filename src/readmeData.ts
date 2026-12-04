export interface StackBadge {
  id: string;
  label: string;
  bgHex: string;
  textHex: string;
  logo?: string;
  logoColor?: string;
  category: 'ai' | 'app' | 'infra';
  enabled: boolean;
}

export interface ProfileConfig {
  name: string;
  headline: string;
  tagline: string;
  portfolioLabel: string;
  portfolioUrl: string;
  linkedinUrl: string;
  githubHandle: string;
  includeGithubLink: boolean;
  email: string;
  sinceLine: string;
  location: string;
  ownershipItems: string[];
  workflowSteps: string[];
}

export const DEFAULT_PROFILE: ProfileConfig = {
  name: 'Sakshi',
  headline: 'AI Engineer · AI Automation · Full-Stack Engineering',
  tagline: 'Building production AI systems, full-stack products, and reliable cloud infrastructure.',
  portfolioLabel: 'Portfolio',
  portfolioUrl: 'https://sakshi-self-delta.vercel.app',
  linkedinUrl: 'https://www.linkedin.com/in/sakshi-jangid-arts/',
  githubHandle: 'sakshi',
  includeGithubLink: false,
  email: 'sakshiijangid@gmail.com',
  sinceLine: '',
  location: 'India',
  ownershipItems: [
    'Architecture',
    'Backend & APIs',
    'Databases',
    'Frontend design',
    'Testing & debugging',
  ],
  workflowSteps: [
    'Understand the problem',
    'Design architecture',
    'Break work into executable tasks',
    'Delegate appropriate work to AI agents',
    'Review implementation',
    'Test assumptions and edge cases',
    'Debug / refactor',
    'Validate security and data flows',
    'Ship',
    'Observe real-world behavior',
    'Iterate',
  ],
};

export const DEFAULT_STACK_BADGES: StackBadge[] = [
  // Application Engineering
  { id: 'typescript', label: 'TYPESCRIPT', bgHex: '3178C6', textHex: 'FFFFFF', logo: 'typescript', logoColor: 'white', category: 'app', enabled: true },
  { id: 'javascript', label: 'JAVASCRIPT', bgHex: 'F7DF1E', textHex: '000000', logo: 'javascript', logoColor: 'black', category: 'app', enabled: true },
  { id: 'react', label: 'REACT', bgHex: '20232A', textHex: 'FFFFFF', logo: 'react', logoColor: '61DAFB', category: 'app', enabled: true },
  { id: 'nodejs', label: 'NODE.JS', bgHex: '339933', textHex: 'FFFFFF', logo: 'nodedotjs', logoColor: 'white', category: 'app', enabled: true },
  { id: 'tailwind', label: 'TAILWIND CSS', bgHex: '0F172A', textHex: 'FFFFFF', logo: 'tailwindcss', logoColor: '38BDF8', category: 'app', enabled: true },

  // Data & Infrastructure
  { id: 'postgresql', label: 'POSTGRESQL', bgHex: '4169E1', textHex: 'FFFFFF', logo: 'postgresql', logoColor: 'white', category: 'infra', enabled: true },
  { id: 'mongodb', label: 'MONGODB', bgHex: '47A248', textHex: 'FFFFFF', logo: 'mongodb', logoColor: 'white', category: 'infra', enabled: true },
  { id: 'firebase', label: 'FIREBASE', bgHex: '1E293B', textHex: 'FFFFFF', logo: 'firebase', logoColor: 'FFCA28', category: 'infra', enabled: true },
];

function encodeShieldSegment(value: string): string {
  return encodeURIComponent(value.trim().replace(/-/g, '--').replace(/_/g, '__').replace(/ /g, '_'));
}

export function buildStackBadgeUrl(badge: StackBadge): string {
  const encodedLabel = encodeShieldSegment(badge.label);
  const logoPart = badge.logo
    ? `&logo=${encodeURIComponent(badge.logo)}&logoColor=${encodeURIComponent(badge.logoColor || 'white')}`
    : '';
  return `https://img.shields.io/badge/${encodedLabel}-${badge.bgHex}?style=for-the-badge${logoPart}`;
}

export function generateReadmeMarkdown(profile: ProfileConfig, badges: StackBadge[]): string {
  const portfolioHref = profile.portfolioUrl.trim().startsWith('http')
    ? profile.portfolioUrl.trim()
    : `https://${profile.portfolioUrl.trim()}`;
  const portfolioLabel = profile.portfolioLabel.trim() || 'Portfolio';
  const linkedinHref = profile.linkedinUrl.trim().startsWith('http')
    ? profile.linkedinUrl.trim()
    : `https://${profile.linkedinUrl.trim()}`;

  const socialLinks: string[] = [
    `  <a href="${portfolioHref}">${portfolioLabel}</a>`,
    `  <a href="${linkedinHref}">LinkedIn</a>`,
  ];

  if (profile.includeGithubLink && profile.githubHandle.trim()) {
    socialLinks.push(
      `  <a href="https://github.com/${profile.githubHandle.trim()}">GitHub</a>`,
    );
  }

  socialLinks.push(
    `  <a href="mailto:${profile.email.trim()}">Email</a>`,
  );

  const aiBadges = badges.filter((b) => b.category === 'ai' && b.enabled);
  const appBadges = badges.filter((b) => b.category === 'app' && b.enabled);
  const infraBadges = badges.filter((b) => b.category === 'infra' && b.enabled);

  const renderBadgeLines = (list: StackBadge[]) =>
    list.map((b) => `![${b.label}](${buildStackBadgeUrl(b)})`).join('\n');

  const workflowDiagram = profile.workflowSteps.join('\n        ↓\n');
  const ownershipMarkdown = profile.ownershipItems.map((item) => `- **${item}**`).join('\n');
  const sinceBlock = profile.sinceLine.trim()
    ? `\n<p><strong>${profile.sinceLine.trim()}</strong></p>\n`
    : '';

  const stackSections: string[] = [];
  if (aiBadges.length > 0) {
    stackSections.push(`### AI & Agentic Systems\n\n${renderBadgeLines(aiBadges)}`);
  }
  if (appBadges.length > 0) {
    stackSections.push(`### Application Engineering\n\n${renderBadgeLines(appBadges)}`);
  }
  if (infraBadges.length > 0) {
    stackSections.push(`### Data & Infrastructure\n\n${renderBadgeLines(infraBadges)}`);
  }

  const stackBlock =
    stackSections.length > 0
      ? `\n---\n\n## Engineering Stack\n\n${stackSections.join('\n\n')}\n`
      : '\n';

  return `<div align="center">

# ${profile.name}

---

### **${profile.headline}**

${profile.tagline}

<p>
${socialLinks.join(' ·\n')}
</p>
${sinceBlock}
</div>

---

## About Me

![Hi I'm Sakshi — Creative web developer and artist](./public/assets/aistudio/Screenshot_2026-12-04_204441_69e6a296.png)

If you value creative visual imagination and fluid user experience over rigid, template-driven design flows, I would like to connect.

I don't treat AI as a replacement for engineering.

I use AI as part of the engineering stack while still owning:

${ownershipMarkdown}

**AI can generate code.** Engineering is deciding what should be built, how it should work, whether it is correct, and whether it deserves to reach production.

---

## Engineering Workflow

My workflow is built around **AI orchestration**, not blind generation.

\`\`\`text
${workflowDiagram}
\`\`\`

The goal is not to generate more code.  
The goal is to **ship better software faster** without giving up engineering judgment.

A beautiful architecture nobody uses is not automatically better than a boring system serving thousands of people reliably.  
Likewise, an application is not valuable simply because it contains an LLM — it should solve a problem.

**Build things. Ship them. Let real users decide.**  
This is the only metric that truly matters.
${stackBlock}`.trimEnd() + '\n';
}
