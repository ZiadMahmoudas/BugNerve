import ziadPortrait from '../assets/team/ziad-mahmoud.webp'
import backendPortrait from '../assets/team/backend-developer.webp'

export const teamMembers = [
  {
    slug: 'ziad-mahmoud',
    name: 'Ziad Mahmoud Mohamed',
    role: 'Frontend Developer',
    discipline: 'Frontend engineering',
    photo: ziadPortrait,
    position: '50% 42%',
    bio: 'Front-End and WordPress developer with hands-on experience in responsive web applications, hybrid mobile interfaces and client-managed websites. Focused on reusable architecture, performance and accessible user experiences.',
    location: 'Cairo, Egypt',
    institution: 'Helwan University',
    education: 'Bachelor of Computer Science — Helwan University (expected 2027)',
    experience: 'Freelance Front-End, WordPress & WooCommerce Developer · 2025–Present',
    projects: 'Nabd Restaurant Platform, Angular product management and notes applications, React projects, and 15+ responsive websites and web interfaces.',
    links: [
      { label: 'GitHub', url: 'https://github.com/ZiadMahmoudas' },
      { label: 'LinkedIn', url: 'https://linkedin.com/in/ziad-mahmoud-mohammed' },
      { label: 'Portfolio', url: 'https://prozikopro.vercel.app' },
    ],
    contributions: [
      { icon: 'code', title: 'Product interface', description: 'Responsive public pages and workspace interfaces for BugNerve.' },
      { icon: 'users', title: 'User experience', description: 'Role-aware journeys, forms and accessible navigation.' },
      { icon: 'server', title: 'Integration readiness', description: 'Frontend structure for authentication, API responses and engineering workflows.' },
    ],
    toolkit: [
      { title: 'Frontend engineering', skills: ['react', 'angular', 'typescript', 'javascript', 'rxjs', 'html', 'css'] },
      { title: 'CMS & commerce', skills: ['wordpress', 'woocommerce'] },
      { title: 'Integration & development', skills: ['api', 'git', 'github', 'dotnet'] },
    ],
  },
  {
    slug: 'backend-developer',
    name: 'Omar Salah',
    role: 'Backend Developer',
    discipline: 'Backend engineering',
    photo: backendPortrait,
    position: '50% 35%',
    bio: 'Part of the backend workstream for BugNerve. This profile will be completed with the contributor’s name, experience and confirmed responsibilities.',
    pending: true,
    workstream: [
      { icon: 'server', title: 'Application API', description: 'ASP.NET Core services for bug management, authentication and business logic.' },
      { icon: 'database', title: 'Data layer', description: 'PostgreSQL storage for users, bugs, projects and analysis results.' },
      { icon: 'code', title: 'Service integration', description: 'Connections between the frontend, AI service and engineering tools.' },
    ],
    projectToolkit: [{ title: 'Planned backend stack', skills: ['aspnet', 'postgresql', 'api'] }],
  },
  ...Array.from({ length: 4 }, (_, index) => ({
    slug: `member-${index + 3}`,
    name: `Team member ${String(index + 3).padStart(2, '0')}`,
    role: 'Role to be confirmed',
    discipline: 'BugNerve team',
    bio: 'This profile is reserved for a BugNerve contributor. Their photograph, role and biography will be added when confirmed.',
    pending: true,
  })),
]
