/**
 * NOCTURNE — central content source for Vishant Kumar.
 *
 * Identity and contact details were supplied directly by Vishant.
 * Professional content is sourced from vishant_kumar.pdf and verified GitHub
 * repositories. Anything without a verified source is left empty and hidden.
 */

export const site = {
  placeholder: false,
  name: 'Vishant Kumar',
  monogram: 'VK',
  logoLetter: 'V',
  role: 'Full Stack Developer | React.js & Django',
  email: 'vishantkumar.dev@gmail.com',
  phone: '+91 9068645897',
  whatsapp: 'https://wa.me/919068645897',
  location: 'Saharanpur, Uttar Pradesh, India',
  timezone: 'IST · GMT+5:30',
  availability: 'Open to Opportunities',
  availabilityLong: 'Open to Opportunities',
  responseTime: '',
  resumeUpdated: '',
  hero: {
    lede: 'Full Stack Developer | React.js & Django.',
    desc: 'Full Stack Developer (BCA, 2026) who builds responsive web applications and RESTful APIs using React.js, Django, and MongoDB/PostgreSQL. Delivered 4 projects featuring JWT authentication, role-based access control, protected routes, and complete CRUD workflows.',
  },
  footerBlurb: 'Full Stack Developer building responsive web applications and RESTful APIs with React.js and Django.',
  socials: [
    { label: 'GitHub', handle: '@vishantkumar01', url: 'https://github.com/vishantkumar01' },
    { label: 'LinkedIn', handle: '/in/vishant-kumar-261158422', url: 'https://www.linkedin.com/in/vishant-kumar-261158422' },
    { label: 'LeetCode', handle: '/u/vishantkumar01', url: 'https://leetcode.com/u/vishantkumar01/' },
  ],
};

export const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/resume', label: 'Resume' },
];

export const marqueeTech = [
  'React.js', 'Django', 'Tailwind CSS', 'JavaScript', 'Python',
  'PostgreSQL', 'MongoDB', 'JWT', 'Redux', 'React Router', 'Context API', 'Git',
];

export const homeWork = ['finance', 'ecommerce-fullstack', 'task-fullstack'];

export const projects = [
  {
    id: 'finance',
    index: '01',
    title: 'Finance Management System',
    titleLong: 'SpendWise — Finance Management System',
    category: 'Full Stack',
    featured: true,
    year: '',
    preview: 'ledger',
    previewUrl: 'spendwise / overview',
    short: 'Track income, expenses, budgets and downloadable financial reports.',
    description: 'SpendWise is a full-stack personal finance tracker built with Django and React. It helps users manage income, expenses, monthly budgets, category trends, account balances, and downloadable financial reports. Includes secure email-based authentication and profile management, a dashboard with summary cards, charts and recent transactions, category-level budget editing, light and dark themes, and a Downloads tab for custom date-range PDF and Excel reports.',
    archiveDescription: 'React · Django · MongoDB Atlas · Recharts · jsPDF · SheetJS',
    stack: ['React 18', 'Vite 5', 'React Router 6', 'Recharts', 'jsPDF', 'SheetJS (xlsx)', 'Python', 'Django', 'MongoDB Atlas'],
    tags: ['React.js', 'Django', 'MongoDB', 'Recharts'],
    filter: 'fullstack',
    live: '',
    github: 'https://github.com/vishantkumar01/Finance-Management-System',
    screenshots: [
      { src: '/assets/projects/finance-overview.webp', caption: 'Overview Dashboard' },
      { src: '/assets/projects/finance-transactions.webp', caption: 'Transactions' },
      { src: '/assets/projects/finance-budget.webp', caption: 'Budget' },
      { src: '/assets/projects/finance-downloads.webp', caption: 'Downloads' },
    ],
  },
  {
    id: 'ecommerce-fullstack',
    index: '02',
    title: 'Fullstack E-commerce',
    titleLong: 'Fullstack E-commerce — React.js & Django',
    category: 'Full Stack',
    year: '',
    preview: 'atlas',
    previewUrl: 'my store / products',
    short: 'A full-stack store with auth, categories, cart and checkout.',
    description: 'A full-stack e-commerce website built using React.js, Tailwind CSS, Django and Python. Features include user authentication, product categories, product details, a shopping cart, checkout, responsive UI, and backend integration for a smooth online shopping experience.',
    archiveDescription: 'React.js · Tailwind CSS · React Router · Django · Python',
    stack: ['React.js', 'React Router', 'Tailwind CSS', 'Django', 'Python'],
    tags: ['React.js', 'Django', 'Tailwind CSS', 'Auth'],
    filter: 'fullstack',
    live: '',
    github: 'https://github.com/vishantkumar01/fullstack_Ecommerce',
    screenshots: [
      { src: '/assets/projects/ecommerce-listing.webp', caption: 'Product Listing' },
      { src: '/assets/projects/ecommerce-login.webp', caption: 'Login' },
      { src: '/assets/projects/ecommerce-details.webp', caption: 'Product Details' },
      { src: '/assets/projects/ecommerce-cart.webp', caption: 'Shopping Cart' },
      { src: '/assets/projects/ecommerce-checkout.webp', caption: 'Checkout' },
    ],
  },
  {
    id: 'task-fullstack',
    index: '03',
    title: 'Task Management Application',
    titleLong: 'Task Management Application — Full Stack (React + Django)',
    category: 'Full Stack',
    year: '',
    preview: 'prism',
    previewUrl: 'tasks / workspace',
    short: 'Per-user tasks with CRUD, status, priority and due dates.',
    description: 'Developed a task manager with full CRUD, status tracking, and per-user priority and due-date features. Secured user data with JWT authentication, protected routes, and middleware for request validation. Built Django REST APIs backed by MongoDB to store and manage user and task data.',
    archiveDescription: 'React.js · Context API · Tailwind CSS · Django · MongoDB · JWT',
    stack: ['React.js', 'Context API', 'Tailwind CSS', 'Python', 'Django', 'MongoDB', 'JWT'],
    tags: ['React.js', 'Django', 'MongoDB', 'JWT'],
    filter: 'fullstack',
    live: '',
    github: '',
    screenshots: [],
  },
  {
    id: 'ecommerce-frontend',
    index: '04',
    title: 'E-Commerce Frontend Application',
    titleLong: 'E-Commerce Frontend Application — React.js',
    category: 'Frontend',
    year: '',
    preview: 'polar',
    previewUrl: 'storefront / react',
    short: 'A responsive storefront with client-side routing and local login state.',
    description: 'Developed a responsive e-commerce frontend with product listings, product details, and category navigation. Implemented client-side routing with React Router and login functionality using LocalStorage. Used conditional rendering to display different pages based on user authentication status.',
    archiveDescription: 'JavaScript · React.js · React Router · LocalStorage · Tailwind CSS',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'React Router', 'LocalStorage', 'Tailwind CSS'],
    tags: ['React.js', 'React Router', 'Tailwind CSS'],
    filter: 'frontend',
    live: '',
    github: '',
    screenshots: [],
  },
  {
    id: 'django-web',
    index: '05',
    title: 'Python & Django Web Application',
    titleLong: 'Python & Django Web Application',
    category: 'Backend',
    year: '',
    preview: 'ledger',
    previewUrl: 'django / mvt',
    short: 'An MVT application with admin, validation and Django auth.',
    description: "Built a Django app using the MVT architecture with models, views, templates, and an admin panel. Implemented CRUD operations, form validation, and user authentication using Django's built-in tools.",
    archiveDescription: 'Python · Django · Django ORM · HTML5 · CSS3',
    stack: ['Python', 'Django', 'Django ORM', 'SQL', 'HTML5', 'CSS3'],
    tags: ['Python', 'Django', 'HTML5'],
    filter: 'backend',
    live: '',
    github: '',
    screenshots: [],
  },
];

export const projectFilters = [
  { id: 'all', label: 'All · 05' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
];

export const archive = projects.map(({ year, title, archiveDescription }) => ({
  year: year || '—',
  title,
  stack: archiveDescription,
}));

export const stats = [
  { value: '04', label: 'Projects in résumé' },
  { value: 'BCA', label: 'Computer Applications' },
  { value: 'JWT', label: 'Auth & protected routes' },
  { value: '02', label: 'SQL & NoSQL databases' },
];

// No dated chapters in the source résumé; hidden until provided.
export const aboutChapters = [];
export const interests = [];

export const education = [
  {
    year: '2023 — 2026',
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Saharanpur Institute of Advanced Studies',
    meta: '2023 – 2026',
    score: '',
  },
];

export const skillGroups = [
  {
    key: 'fe', num: '01 — FRONTEND', icon: 'code', title: 'Frontend',
    blurb: 'Responsive interfaces built with React and Tailwind CSS.',
    skills: ['React.js', 'Redux', 'Context API', 'React Router', 'Tailwind CSS', 'Responsive Design'],
    extras: [],
  },
  {
    key: 'be', num: '02 — BACKEND', icon: 'server', title: 'Backend',
    blurb: 'RESTful APIs and Django services.',
    skills: ['Django', 'REST API Design', 'Middleware', 'MVT Architecture', 'Django Admin'],
    extras: [],
  },
  {
    key: 'db', num: '03 — DATABASE', icon: 'db', title: 'Databases',
    blurb: 'SQL and NoSQL data modelling.',
    skills: ['PostgreSQL', 'MongoDB'],
    extras: [],
  },
  {
    key: 'auth', num: '04 — AUTH & SECURITY', icon: 'spark', title: 'Auth & security',
    blurb: 'Protected routes and role-based access control.',
    skills: ['JWT', 'Secure Password Hashing', 'Role-Based Access Control', 'Protected Routes'],
    extras: [],
  },
  {
    key: 'tools', num: '05 — TOOLS', icon: 'pen', title: 'Tools',
    blurb: 'The everyday toolkit.',
    skills: ['Git', 'GitHub', 'Postman', 'Node.js (React tooling)', 'NPM', 'VS Code'],
    extras: [],
  },
];

export const signatureStack = [
  { short: 'Re', label: 'React.js' },
  { short: 'Dj', label: 'Django' },
  { short: 'Pg', label: 'PostgreSQL' },
  { short: 'Mo', label: 'MongoDB' },
  { short: 'Jw', label: 'JWT' },
];

// Not described in the source résumé; hidden until provided.
export const processSteps = [];
export const experience = [];
export const achievements = [];

export const talkCollab = [
  { n: '01', title: 'Freelance', text: 'A focused website, product or feature — scoped clearly, shipped on time.', on: true },
  { n: '02', title: 'Full-time', text: 'Joining a product team that cares about craft on both sides of the stack.' },
  { n: '03', title: 'Collaboration', text: 'Creative development for studios: motion, WebGL and interactive builds.' },
  { n: '04', title: 'Mentorship', text: 'Portfolio reviews and honest feedback for early-career developers.' },
];

export const projectTypes = ['Website', 'Web app', 'Backend / API', 'Something else'];

// Awaiting answers written in Vishant's own words.
export const contactFaqs = [];
