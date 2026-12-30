export const PROFILE = {
  brand: 'Bilel Magherby',
  name: 'Bilel Magherby',
  role: 'Junior Full-Stack Developer',
  location: 'Hammamet, Tunisia 8050',
  phone: '+216 90 388 911',
  phoneHref: 'tel:+21690388911',
  email: 'bilelmagherby@gmail.com',
  emailHref: 'mailto:bilelmagherby@gmail.com',
  linkedin: 'https://www.linkedin.com/in/bilel-magherby-4ab8b927b/',
  github: 'https://github.com/BilelMagherby',
  photo: '/bilel-portrait.jpg',
  bio: 'I build full-stack web platforms, real-time dashboards, and business automation systems—combining Swiss-level visual precision with scalable backend architecture.',
};

export const PROJECTS = [
  {
    id: '01',
    title: 'Football Pitch Reservation & Match Platform',
    client: 'Full-Stack Production',
    year: '2025',
    badge: 'LIVE PRODUCTION',
    accent: '#FF6B35',
    description:
      'A multi-role sports ecosystem where football teams book stadiums, schedule matches, and coordinate across four distinct user roles: Stadium Owners, Team Leaders, Referees, and Player Profiles.',
    contribution: 'End-to-end architecture, role-based access control, real-time booking engine, and responsive UI.',
    outcome: 'Live in production with complete multi-role workflows for players, referees, and stadium owners.',
    stack: ['React.js', 'Node.js', 'PostgreSQL', 'REST APIs', 'Role-Based Auth'],
    liveUrl: 'https://football-rouge-beta.vercel.app/',
    mockupType: 'football',
  },
  {
    id: '02',
    title: 'AI Invoice Indicator & Accounting Dashboard',
    client: 'Natheel · Saudi Arabia',
    year: '2024–2025',
    badge: 'AI & AUTOMATION',
    accent: '#FFAD66',
    description:
      'Intelligent financial analytics and invoice tracking platform integrated with Foodics POS & accounting workflows, built to eliminate manual reconciliation bottlenecks.',
    contribution: 'Full-stack dashboard engineering, AI workflow integration, and Foodics POS data synchronization.',
    outcome: 'Reduced a 3-month manual accounting & reporting process down to 5 minutes.',
    stack: ['React.js', 'Node.js', 'PostgreSQL', 'AI Integration', 'Foodics POS'],
    liveUrl: null,
    mockupType: 'invoice',
  },
  {
    id: '03',
    title: 'Enterprise Software & Mobile Suite',
    client: 'Cap Wave · Tunisia',
    year: '2024',
    badge: 'ENTERPRISE',
    accent: '#FF6B35',
    description:
      'Custom business management software, real-time KPI dashboards, and cross-platform mobile applications engineered for daily operational control.',
    contribution: 'Full-stack web & mobile development, database schema design, and API integration.',
    outcome: '1 year of continuous production delivery across web and mobile platforms.',
    stack: ['React.js', 'Node.js', 'PostgreSQL', 'Mobile Apps', 'Dashboards'],
    liveUrl: null,
    mockupType: 'enterprise',
  },
  {
    id: '04',
    title: 'Restaurant Management Web App',
    client: 'Hammamet Service',
    year: '2024',
    badge: 'OPERATIONS',
    accent: '#FFAD66',
    description:
      'Complete restaurant operations platform handling digital menus, live orders, table reservations, and staff coordination with secure authentication.',
    contribution: 'System architecture, database design, admin dashboard, and interactive client interface.',
    outcome: 'Streamlined restaurant workflows with unified admin and client experiences.',
    stack: ['Web App', 'Admin Dashboard', 'Authentication', 'Database Design'],
    liveUrl: null,
    mockupType: 'restaurant',
  },
  {
    id: '05',
    title: 'Partner Doctors Internal Platform',
    client: 'Tunisia Telecom',
    year: '2023',
    badge: 'INTERNAL PLATFORM',
    accent: '#FF6B35',
    description:
      'Dynamic internal web platform connecting and managing partner doctors for Tunisia Telecom, built with strict access control and data compliance.',
    contribution: 'UI design, database integration, testing, and performance optimization.',
    outcome: 'Improved organizational communication and operational data management.',
    stack: ['UI/UX Design', 'Database Integration', 'Web Platform', 'Testing'],
    liveUrl: null,
    mockupType: 'telecom',
  },
];

export const EXPERIENCES = [
  {
    index: '01',
    role: 'Software Developer (Mission)',
    company: 'Natheel',
    location: 'Saudi Arabia',
    period: '5 Months',
    highlights: [
      'Built custom project websites using React, Node.js, and PostgreSQL deployed on GoDaddy hosting.',
      'Engineered an AI-integrated Invoice Indicator Dashboard that cut a 3-month manual process down to 5 minutes.',
      'Managed accounting workflows and integrated Foodics POS & accounting systems.',
    ],
  },
  {
    index: '02',
    role: 'Full-Stack Developer',
    company: 'Cap Wave',
    location: 'Tunisia',
    period: '1 Year',
    highlights: [
      'Developed enterprise software and real-time management dashboards using React, Node.js, and PostgreSQL.',
      'Built cross-platform mobile applications tailored to client business workflows.',
      'Collaborated across the full software lifecycle from database design to production.',
    ],
  },
  {
    index: '03',
    role: 'Web Development Intern',
    company: 'Hammamet Service',
    location: 'Hammamet',
    period: 'June 2024 – July 2024',
    highlights: [
      'Designed and developed a restaurant management web app for menus, orders, reservations, and staff coordination.',
      'Implemented secure authentication, an intuitive admin dashboard, and an interactive client interface.',
    ],
  },
  {
    index: '04',
    role: 'Web Development Intern',
    company: 'Tunisia Telecom',
    location: 'Nabeul',
    period: 'June 2023 – July 2023',
    highlights: [
      'Developed a dynamic internal web platform to manage and connect partner doctors.',
      'Led UI design, database integration, testing, and feature refinement.',
    ],
  },
];

export const SKILL_MATRIX = [
  {
    category: 'FRONTEND',
    items: ['React.js', 'Next.js', 'TypeScript', 'UI/UX & Dashboards', 'Responsive Systems'],
  },
  {
    category: 'BACKEND & API',
    items: ['Node.js', 'PHP & Laravel', 'Python & FastAPI', 'REST APIs', 'Role-Based Auth'],
  },
  {
    category: 'DATA & ERP',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'ERP & Accounting Tech', 'Business Automation'],
  },
  {
    category: 'DEVOPS & CLOUD',
    items: ['Docker', 'Git & GitHub', 'Server Management', 'GoDaddy Hosting', 'Vercel Deployment'],
  },
];
