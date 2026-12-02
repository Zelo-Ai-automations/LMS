
export const blogCategories = [
  'All',
  'Career',
  'Web Dev',
  'Data & AI',
  'Design',
  'Finance',
  'Product news',
];

export const featuredArticle = {
  slug: 'frontend-roadmap-2027',
  category: 'Career',
  readingTime: '12 min read',
  title: 'How to become a frontend developer in 2027: the complete roadmap',
  excerpt:
    'Skills, projects, salaries and a month-by-month plan — from helping 18,000+ learners land their first developer job.',
  author: 'Rohan Mehta',
  initials: 'RM',
  date: '14 Dec 2026',
  artwork: 'roadmap 2027',
  background: '#E9E1FF',
  accent: '#6840DA',
};

export const blogArticles = [
  {
    id: 'design-portfolio',
    slug: '12-portfolio-mistakes-designers',
    category: 'Design',
    title: '12 portfolio mistakes that cost designers interviews',
    excerpt:
      'What hiring managers actually look for — and how to fix your case studies.',
    author: 'Ananya Iyer',
    date: '11 Dec',
    readingTime: '6 min read',
    artwork: 'Ux',
    background: '#FCE5D9',
    accent: '#A7461D',
  },
  {
    id: 'sql-vs-python',
    slug: 'sql-vs-python-for-analytics',
    category: 'Data & AI',
    title: 'SQL vs Python: what to learn first for analytics',
    excerpt:
      'A practical answer based on 2,400 analyst job listings in India.',
    author: 'Dr. Vikram Rao',
    date: '9 Dec',
    readingTime: '5 min read',
    artwork: 'SQL',
    background: '#DDF2E9',
    accent: '#276C59',
  },
  {
    id: 'sip-vs-lumpsum',
    slug: 'sip-vs-lump-sum-mutual-funds',
    category: 'Finance',
    title: 'SIP vs lump sum: a beginner’s guide to mutual funds',
    excerpt:
      'How each works, the maths behind them and when to use which.',
    author: 'Kavya Sharma',
    date: '7 Dec',
    readingTime: '7 min read',
    artwork: 'SIP',
    background: '#DFEAFE',
    accent: '#2859A5',
  },
  {
    id: 'first-tech-interview',
    slug: 'crack-your-first-tech-interview',
    category: 'Career',
    title: 'How to crack your first tech interview as a fresher',
    excerpt:
      'The 4-week prep plan our mentors give every learner.',
    author: 'Karan Singh',
    date: '5 Dec',
    readingTime: '9 min read',
    artwork: 'Hire',
    background: '#F7F0C5',
    accent: '#75631A',
  },
  {
    id: 'react-server-components',
    slug: 'react-server-components-explained',
    category: 'Web Dev',
    title: 'React Server Components, explained simply',
    excerpt:
      'What runs where, why it matters and how to migrate safely.',
    author: 'Rohan Mehta',
    date: '3 Dec',
    readingTime: '8 min read',
    artwork: 'RSC',
    background: '#E9E1FF',
    accent: '#6840DA',
  },
  {
    id: 'guided-learning-paths',
    slug: 'guided-learning-paths-mentor-reviews',
    category: 'Product news',
    title: 'New: guided learning paths with mentor reviews',
    excerpt:
      'Structured, multi-course programs with projects and certificates.',
    author: 'Learnova Team',
    date: '1 Dec',
    readingTime: '3 min read',
    artwork: 'New',
    background: '#FCE5D9',
    accent: '#A7461D',
  },
];

export const roadmapArticle = {
  ...featuredArticle,

  intro:
    'If you’re starting from scratch in 2027, frontend development is still one of the fastest routes into a tech career in India. Companies of every size need people who can turn designs into fast, accessible web apps.',

  sections: {
    fundamentals: {
      id: 'month-1-2',
      title: 'Month 1–2: HTML, CSS and JavaScript',
      body:
        'Start with the fundamentals. Build three small pages a week and publish each one. By week eight you should be comfortable with layout, forms and fetching data from an API.',
    },

    frameworks: {
      id: 'month-3-4',
      title: 'Month 3–4: React and Next.js',
      body:
        'Once your JavaScript is solid, learn React. Focus on components, state and data fetching before reaching for libraries. Then move to Next.js — most startups hiring freshers now expect it.',
    },

    projects: {
      id: 'month-5',
      title: 'Month 5: Projects',
      body:
        'In month five, combine everything into a capstone: a course marketplace, a personal finance tracker or a job board. Deploy it, write a README and record a two-minute walkthrough video.',
    },
  },

  tags: [
    '#frontend',
    '#react',
    '#career',
    '#roadmap',
    '#freshers',
  ],

  authorBio:
    'Senior engineer and instructor of Full-Stack Web Development with Next.js. Has mentored 18,000+ learners.',
};
