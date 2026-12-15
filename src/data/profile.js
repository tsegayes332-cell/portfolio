// All portfolio content lives here. Edit this file to update the site's text,
// links and projects; the components only handle layout.

export const profile = {
  name: 'Selamawit Tsegaye',
  initials: 'ST',
  role: 'Software Developer',
  location: 'Addis Ababa, Ethiopia',
  email: 'tsegayes332@gmail.com',
  phone: '+251 940 680 260',
  phoneHref: 'tel:+251940680260',
  github: 'https://github.com/tsegayes332-cell',
  githubHandle: 'tsegayes332-cell',
  resume: '/Selamawit-Tsegaye-CV.pdf',
  openToWork: true,

  // Contact form: get a free access key at https://web3forms.com (sign up with
  // the email address above) and paste it here. Messages then arrive straight
  // in your inbox. While this is empty, the form opens the visitor's email app.
  web3formsKey: '',
};

export const hero = {
  headline: 'Software developer building production CAD tools, web platforms and mobile apps.',
  intro:
    'I hold a B.Sc. in Computer Science from Haramaya University. Today I build an AutoCAD add-in in C#/.NET that automates reinforcement detailing for structural engineers, and I ship web and mobile products end to end, from database schema to interface.',
};

export const highlights = [
  { value: '~70k', label: 'lines of production C# in an AutoCAD add-in' },
  { value: '6', label: 'applications built end to end' },
  { value: '2', label: 'live payment integrations: Stripe and Chapa' },
  { value: '3', label: 'interface languages: English, Amharic, Afaan Oromoo' },
];

export const about = {
  paragraphs: [
    "I'm a software developer based in Ethiopia. Since 2026 I've worked with a structural engineering office, building a production AutoCAD add-in that reads architectural plans and generates reinforcement drawings and bar bending schedules.",
    "Alongside that I build full-stack web and mobile products: event ticketing, crowdfunding, school management and a farmers' marketplace. I care most about the parts users never see but always feel: payments that can't double-charge, bookings that can't overlap, and interfaces that work in the language people actually speak.",
  ],
  facts: [
    { label: 'Currently', value: 'Software Developer, Structural Engineering Office' },
    { label: 'Education', value: 'B.Sc. Computer Science, Haramaya University (2025)' },
    { label: 'Based in', value: 'Addis Ababa, Ethiopia' },
    { label: 'Languages', value: 'English (professional), Amharic (native)' },
  ],
};

export const experience = [
  {
    role: 'Software Developer',
    company: 'Structural Engineering Office',
    period: '2026 – Present',
    summary: 'Shelter Detailer, an AutoCAD add-in used by structural engineers.',
    points: [
      'Built an AutoCAD add-in (~70,000 lines of C# on the AutoCAD .NET API) that reads architectural shelter plans in DWG/DXF and detects walls, openings, doors, windows, slabs and floor levels.',
      "Automated the reinforcement drawings (stirrup cages, U- and O-bars, slab bar families and plan dimensions), following the engineers' detailing rules.",
      "Calculated every bar's length from the drawn geometry and produced bar bending schedules (BBS).",
      "Wrote Python audit scripts that compare generated drawings with the engineers' reference drawings to catch regressions before each release.",
      'Shipped releases through an AutoCAD ribbon and a Windows installer supporting AutoCAD 2021–2024.',
    ],
    stack: ['C#', '.NET', 'AutoCAD .NET API', 'Python'],
  },
  {
    role: 'Web Developer (Internship)',
    company: 'Ethiopian Roads Administration',
    period: '2025',
    summary: null,
    points: [
      'Designed and built a responsive website for the Ethiopian Roads Administration.',
      'Focused on clear navigation and accessibility so staff and stakeholders could use it easily.',
      "Worked with the organisation to shape the solution around its needs.",
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
];

export const projects = [
  {
    title: 'Habesha Events',
    type: 'Event discovery & ticketing platform',
    summary:
      'A bilingual (English/Amharic) directory where people discover Ethiopian events and buy tickets in birr.',
    points: [
      'Prevents ticket overselling with a row lock inside a Prisma transaction and an idempotent payment guard.',
      'Chapa payments with callback verification and automatic confirmation emails.',
      'Admin moderation workflow, Cloudinary image uploads and Ethiopian-calendar dates.',
    ],
    stack: ['React 19', 'Vite', 'Tailwind CSS', 'Express 5', 'Prisma', 'PostgreSQL', 'Chapa'],
    image: '/images/projects/habesha-events.webp',
    demo: 'https://habesha-events-pied.vercel.app',
    code: 'https://github.com/tsegayes332-cell/habesha-events',
  },
  {
    title: 'Farmers Marketplace',
    type: 'Mobile marketplace · Final-year project',
    summary:
      'A React Native app that connects Ethiopian farmers directly with buyers and transporters.',
    points: [
      'Four roles (farmer, buyer, transporter, admin) across 22 screens and 34 REST endpoints.',
      'Real-time buyer–farmer chat over Socket.IO with JWT-authenticated connections.',
      'Chapa payments with HMAC-SHA256 webhook checks, and stock restored when a payment fails.',
    ],
    stack: ['React Native', 'TypeScript', 'Redux Toolkit', 'Express 5', 'Prisma', 'PostgreSQL', 'Socket.IO'],
    image: '/images/projects/farmers-marketplace.webp',
    demo: null,
    code: 'https://github.com/tsegayes332-cell/FarmersMarketplace-',
  },
  {
    title: 'Lumière',
    type: 'Salon booking platform',
    summary:
      'Booking platform for a beauty salon, with separate areas for customers, staff and admins.',
    points: [
      '25 REST endpoints with role-scoped routing for customers, staff and admins.',
      "Rejects double bookings at the API, returning HTTP 409 when a stylist's slot is taken.",
      'JWT and bcrypt authentication, Helmet hardening and an admin analytics dashboard.',
    ],
    stack: ['React 19', 'Vite', 'Bootstrap 5', 'Three.js', 'Recharts', 'Express', 'MySQL'],
    image: '/images/projects/lumiere.webp',
    demo: 'https://beauty-salon-l2hl.vercel.app',
    code: 'https://github.com/tsegayes332-cell/beauty-salon',
  },
  {
    title: 'BakeHub',
    type: 'Bakery ordering website',
    summary:
      'Online storefront for a bakery, with a product catalogue, online ordering and an admin dashboard.',
    points: [
      'Product catalogue with categories and a detail page for every item.',
      'Online order form backed by its own API routes.',
      'Sign-in-protected admin area for managing products and orders.',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Next.js API routes'],
    image: '/images/projects/bakehub.webp',
    demo: 'https://bakehub-swart.vercel.app',
    code: null,
  },
];

export const moreProjects = [
  {
    title: 'Donation Platform',
    type: 'Crowdfunding & payments',
    summary:
      'Crowdfunding platform with 95 API endpoints and a 40-table MySQL schema. Stripe Payment Intents for one-time and recurring donations with signature-verified webhooks, plus an offline-capable PWA.',
    stack: ['PHP 8', 'MySQL', 'Stripe', 'PWA', 'Chart.js'],
    code: 'https://github.com/tsegayes332-cell/donation-platform',
  },
  {
    title: 'EduSaaS',
    type: 'School management system',
    summary:
      'Six-role school platform (~27,600 lines of PHP, 27-table MySQL schema) with timetable conflict detection, grading, printable transcripts and hardened, CSRF-protected sessions.',
    stack: ['PHP 8', 'MySQL', 'JavaScript', 'Apache'],
    code: 'https://github.com/tsegayes332-cell/school-management-system',
  },
];

export const skills = [
  { group: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'PHP', 'Python', 'SQL'] },
  {
    group: 'Frontend',
    items: ['React', 'React Native (Expo)', 'Vite', 'Tailwind CSS', 'Bootstrap', 'Redux Toolkit', 'React Router', 'Recharts', 'Three.js', 'i18next'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express', 'PHP 8', 'REST API design', 'Prisma', 'Socket.IO', 'JWT', 'Zod', 'Nodemailer'],
  },
  {
    group: 'Databases',
    items: ['PostgreSQL', 'MySQL / MariaDB', 'Schema design', 'Transactions & row locking'],
  },
  {
    group: 'Desktop & CAD',
    items: ['.NET', 'AutoCAD .NET API', 'DWG/DXF processing', 'Computational geometry', 'Bar bending schedules'],
  },
  {
    group: 'Integrations',
    items: ['Stripe', 'Chapa', 'Cloudinary', 'Firebase Cloud Messaging', 'Web Push'],
  },
  { group: 'Tools', items: ['Git', 'GitHub', 'Vercel', 'Render', 'npm', 'Composer', 'VS Code'] },
];
