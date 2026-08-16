// Local seed content. This mirrors the shape of the Supabase tables
// (see supabase/schema.sql) so switching from the demo store to a real
// Supabase project is a drop-in change — no UI code has to move.

export const seedProfile = {
  name: 'Shreyas Uday Govalkar',
  headline: 'Full-Stack Developer · Creative Technologist · Vibe Coder',
  bio: "I'm a passionate developer who enjoys building modern web experiences, exploring new technologies and turning ideas into real-world products.",
  short_description:
    "I build interactive digital experiences, modern web applications and ideas that turn into products.",
  location: 'India',
  availability: true,
  availability_message: 'Available for work',
  resume_url: '',
  portfolio_description:
    'A developer portfolio built around design, functionality and purpose.',
}

export const seedSkills = [
  { id: 's1', name: 'HTML', category: 'Core', sort_order: 1 },
  { id: 's2', name: 'CSS', category: 'Core', sort_order: 2 },
  { id: 's3', name: 'JavaScript', category: 'Core', sort_order: 3 },
  { id: 's4', name: 'React', category: 'Framework', sort_order: 4 },
  { id: 's5', name: 'Vite', category: 'Framework', sort_order: 5 },
  { id: 's6', name: 'Supabase', category: 'Backend', sort_order: 6 },
  { id: 's7', name: 'Vibe Coding', category: 'Practice', sort_order: 7 },
  { id: 's8', name: 'Python', category: 'Core', sort_order: 8 },
]

export const seedProjects = [
  {
    id: 'p1',
    title: 'MoneyPilot',
    slug: 'moneypilot',
    description: 'AI-powered personal finance platform.',
    long_description:
      'MoneyPilot helps people understand and plan their finances through an AI-assisted interface — tracking spending, surfacing patterns and turning raw transaction data into decisions someone can actually act on.',
    problem:
      'Personal finance tools tend to show numbers without context, leaving people to do the interpretation themselves.',
    solution:
      'A Supabase-backed app pairs structured financial data with an AI layer that explains what the numbers mean and what to do next.',
    features: [
      'AI-assisted spending insights',
      'Real-time sync with Supabase',
      'Clean, distraction-free dashboard',
    ],
    challenges:
      'Balancing how much the AI should say versus how much the interface should simply show, so the tool stays useful rather than noisy.',
    outcome:
      'A working platform that turns transaction data into plain, actionable guidance.',
    image_url: '',
    technologies: ['React', 'Supabase', 'AI'],
    category: 'Web App',
    year: '2026',
    live_url: '',
    github_url: '',
    featured: true,
    sort_order: 1,
  },
  {
    id: 'p2',
    title: 'RevenueOS',
    slug: 'revenueos',
    description: 'Autonomous ABM / revenue orchestration platform.',
    long_description:
      'RevenueOS coordinates account-based marketing workflows autonomously — sequencing outreach, scoring accounts and keeping revenue teams focused on the accounts worth their time.',
    problem:
      'Revenue teams juggle account data across too many disconnected tools to act on it consistently.',
    solution:
      'A single orchestration layer built on React and Supabase that scores and sequences account activity automatically.',
    features: [
      'Account scoring engine',
      'Automated outreach sequencing',
      'Live pipeline view',
    ],
    challenges:
      'Designing data models flexible enough for varied go-to-market motions without becoming unmanageable.',
    outcome: 'A functioning orchestration layer for account-based revenue workflows.',
    image_url: '',
    technologies: ['React', 'Supabase', 'AI'],
    category: 'Platform',
    year: '2026',
    live_url: '',
    github_url: '',
    featured: true,
    sort_order: 2,
  },
  {
    id: 'p3',
    title: 'BandVerse',
    slug: 'bandverse',
    description: 'Platform for musicians to connect, collaborate and grow.',
    long_description:
      'BandVerse gives musicians a shared space to find collaborators, share work in progress and build an audience — built from a guitarist’s own frustrations with scattered tools.',
    problem:
      'Musicians looking to collaborate rely on a patchwork of DMs, group chats and file links.',
    solution:
      'A dedicated platform for discovery, collaboration and sharing, built with React and Supabase.',
    features: [
      'Musician profiles and discovery',
      'Collaboration spaces',
      'Track and project sharing',
    ],
    challenges: 'Keeping the collaboration model simple enough for casual musicians to actually use.',
    outcome: 'A working community platform purpose-built for musicians.',
    image_url: '',
    technologies: ['React', 'Supabase', 'Music'],
    category: 'Community',
    year: '2025',
    live_url: '',
    github_url: '',
    featured: true,
    sort_order: 3,
  },
  {
    id: 'p4',
    title: 'GameHub Shop',
    slug: 'gamehub-shop',
    description: 'Gaming accessories e-commerce platform.',
    long_description:
      'A storefront for gaming accessories with a fast, clean shopping experience — from browsing to checkout, built on React with Supabase powering the catalog and orders.',
    problem: 'Many gaming accessory storefronts feel cluttered and slow.',
    solution: 'A lean e-commerce build focused on speed, clarity and a distraction-free checkout.',
    features: ['Product catalog', 'Cart and checkout flow', 'Order management via Supabase'],
    challenges: 'Keeping the storefront performant while handling product variants and inventory state.',
    outcome: 'A fast, functional storefront for gaming gear.',
    image_url: '',
    technologies: ['React', 'E-Commerce', 'Supabase'],
    category: 'E-Commerce',
    year: '2025',
    live_url: '',
    github_url: '',
    featured: true,
    sort_order: 4,
  },
  {
    id: 'p5',
    title: '2D → 3D Walkthrough',
    slug: '2d-3d-walkthrough',
    description: 'AI-powered floor-plan to immersive 3D walkthrough experience.',
    long_description:
      'Takes a flat 2D floor plan and reconstructs it into a navigable 3D walkthrough, using AI to infer structure and Three.js to render the space.',
    problem: 'Floor plans are hard for non-architects to visualize in real space.',
    solution: 'An AI pipeline interprets the 2D plan and generates a 3D scene people can walk through in-browser.',
    features: ['2D plan parsing', 'AI-assisted 3D reconstruction', 'Real-time Three.js walkthrough'],
    challenges: 'Getting AI-inferred geometry to reliably match real floor-plan proportions.',
    outcome: 'A functioning prototype that turns static plans into explorable 3D spaces.',
    image_url: '',
    technologies: ['React', 'Three.js', 'AI'],
    category: 'Experiment',
    year: '2026',
    live_url: '',
    github_url: '',
    featured: false,
    sort_order: 5,
  },
]

export const seedInterests = [
  {
    id: 'i1',
    title: 'Guitarist',
    icon: 'guitar',
    text: 'Music is my escape. It inspires the way I think, create and build.',
    sort_order: 1,
  },
  {
    id: 'i2',
    title: 'Video Games',
    icon: 'gamepad',
    text: 'Gaming keeps me focused, sharp and competitive.',
    sort_order: 2,
  },
]

export const seedLinks = {
  github: '',
  linkedin: '',
  instagram: '',
  youtube: '',
  twitter: '',
  discord: '',
  custom: [],
}

export const seedSettings = {
  hiring_email: 'hello@shreyasgovalkar.dev',
  contact_email: 'hello@shreyasgovalkar.dev',
  location: 'India',
  availability_message: 'Available for work',
  theme: {
    background: '#0a0908',
    text: '#f4f1ea',
    accent: '#c9a876',
    mode: 'dark',
    animation_intensity: 'normal',
  },
}
