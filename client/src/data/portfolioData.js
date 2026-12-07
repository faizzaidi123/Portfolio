// Centralized portfolio configuration — synced with Mohd Faiz's CV.

export const personalInfo = {
  name: 'Mohd Faiz',
  shortBrand: 'faiz.dev',
  role: 'MERN Full Stack Developer | Web Developer',
  headlineRoles: [
    'MERN Full Stack Developer',
    'Web Developer @ Edit One',
    'React & Node.js Builder',
    'REST API & CRM Engineer',
  ],
  experience: '1 Year',
  education: 'B.Tech in Computer Science',
  location: 'Delhi NCR, India',
  specialization: 'MongoDB, Express.js, React.js, Node.js',
  availability: 'Immediate Joiner • Open to Full-Stack MERN Roles',
  languages: 'English, Hindi',
  heroTagline:
    'Computer Science graduate and MERN Full Stack Developer with 1 year of professional experience at Edit One International, focused on responsive web applications, CRM-based solutions, REST APIs, and database-driven systems.',
  aboutSummary:
    'I am a B.Tech Computer Science graduate (Moradabad Institute of Technology) and MERN Full Stack Developer based in Delhi NCR with 1 year of professional experience at Edit One International alongside a MERN Stack internship at DUCAT.',
  aboutJourney:
    'From building foundational web interfaces during my B.Tech (2021–2025) and completing an intensive MERN Stack internship at DUCAT (July 2024 – June 2025), to engineering production CRM solutions and REST APIs as a Web Developer at Edit One International, I focus on writing clean, scalable, and user-centric code.',
  // To display your own photo: place a photo inside /public/profile.jpg and set profileImage: '/profile.jpg'
  profileImage: '',
  resumeUrl: '/Mohd_Faiz_CV.pdf',
  resumeFileName: 'Mohd_Faiz_CV.pdf',
};

export const socialLinks = {
  github: 'https://github.com/faizzaidi123',
  linkedin: 'https://www.linkedin.com/in/faiz-zaidi-038590244/',
  email: 'faizzaidi1110@gmail.com',
  whatsapp: 'https://wa.me/918194018851',
  whatsappDisplay: '+91 81940 18851',
};

export const contactConfig = {
  // Optional: paste your Formspree endpoint (e.g. 'https://formspree.io/f/your_id') to receive form emails directly.
  // When empty, submitting the form validates input, shows instant confirmation, and offers a 1-click mailto fallback.
  formspreeEndpoint: '',
};

export const stats = [
  { label: 'Current Experience', value: '1 Year', sub: 'Web Developer @ Edit One' },
  { label: 'Internship', value: '1 Year', sub: 'DUCAT MERN Stack' },
  { label: 'B.Tech CS', value: '2021–25', sub: 'MIT Moradabad' },
  { label: 'Availability', value: 'Immediate', sub: 'English & Hindi' },
];

export const skillCategories = ['All', 'Frontend', 'Backend', 'Database', 'Tools & Other'];

export const skills = [
  { name: 'React.js', category: 'Frontend', level: 92, tag: 'Hooks, Context, Redux' },
  { name: 'JavaScript (ES6+)', category: 'Frontend', level: 90, tag: 'Async, DOM, Modern JS' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 92, tag: 'Responsive & Modern UI' },
  { name: 'HTML5 & CSS3', category: 'Frontend', level: 95, tag: 'Semantic & Responsive UI' },
  { name: 'Node.js', category: 'Backend', level: 88, tag: 'Server-Side Services' },
  { name: 'Express.js', category: 'Backend', level: 89, tag: 'Middleware & Routing' },
  { name: 'REST APIs', category: 'Backend', level: 90, tag: 'CRUD, Auth & Integration' },
  { name: 'JWT Authentication', category: 'Backend', level: 86, tag: 'RBAC & Token Security' },
  { name: 'MongoDB', category: 'Database', level: 88, tag: 'Retrieval, Indexing & Tuning' },
  { name: 'SQL', category: 'Database', level: 80, tag: 'Relational Queries & Joins' },
  { name: 'Git & GitHub', category: 'Tools & Other', level: 88, tag: 'Version Control & Collaboration' },
  { name: 'Postman & VS Code', category: 'Tools & Other', level: 90, tag: 'API Testing & Debugging' },
  { name: 'CRM & Customer Data', category: 'Tools & Other', level: 88, tag: 'CRM Management & Workflows' },
];

export const projectCategories = ['All', 'MERN Stack', 'Enterprise', 'Web Platform'];

export const projects = [
  {
    id: 'language-translation',
    previewType: 'translator',
    title: 'Language Translation',
    subtitle: 'MERN Stack Application',
    category: 'MERN Stack',
    featured: true,
    description:
      'Multilingual translation application with responsive UI, instant language switching, text-to-speech playback, backend APIs, and efficient data handling.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'CSS3'],
    liveUrl: 'https://language-translation-self.vercel.app/',
    githubUrl: 'https://github.com/faizzaidi123/Lingo-AI-Language-Translation',
  },
  {
    id: 'job-portal',
    previewType: 'job-portal',
    title: 'Job Portal',
    subtitle: 'MERN Stack Application',
    category: 'MERN Stack',
    featured: true,
    description:
      'Job-seeker and employer platform with resume upload support, location/salary/role filtering, job bookmarking, one-click apply, and full recruitment workflow support.',
    techStack: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    liveUrl: 'https://job-portal-one-blue-36.vercel.app',
    githubUrl: 'https://github.com/faizzaidi123/JOB-PORTAL',
  },
  {
    id: 'crm-dashboard',
    previewType: 'crm',
    title: 'CRM Dashboard — Lead Management',
    subtitle: 'Enterprise Multi-Tenant CRM & Pipeline',
    category: 'Enterprise',
    featured: true,
    description:
      'Enterprise CRM and lead management system (WorkSphere) featuring lead capture, customer conversion, Kanban deal pipeline, RBAC permissions, and MongoDB analytics.',
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    liveUrl: 'https://worksphere-crm-two.vercel.app',
    githubUrl: 'https://github.com/faizzaidi123/worksphere-crm',
  },
  {
    id: 'digital-karbala',
    previewType: 'karbala',
    title: 'Digital Karbala',
    subtitle: 'Zaireen Companion Platform',
    category: 'Web Platform',
    featured: true,
    description:
      'Accessible companion web platform built for Zaireen with structured shrine details, Ziyarat guides, responsive navigation, and clean mobile-first UI.',
    techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'Responsive UI', 'Vercel'],
    liveUrl: 'https://karbala-project-faiz.vercel.app',
    githubUrl: 'https://github.com/faizzaidi123/karbala-project-faiz',
  },
  {
    id: 'newsapp-live',
    previewType: 'newsapp',
    title: 'NewsApp — React.js',
    subtitle: 'Dynamic News & City Weather Aggregator',
    category: 'Web Platform',
    featured: false,
    description:
      'Dynamic news aggregator with category filtering, keyword search, Hindi/English editions, popularity-based sorting, city weather, and Vercel serverless API integration.',
    techStack: ['React.js', 'JavaScript', 'REST APIs', 'Serverless Proxy', 'CSS3'],
    liveUrl: 'https://newsapp-2zwi-omega.vercel.app',
    githubUrl: 'https://github.com/faizzaidi123/Newsapp',
  },
  {
    id: 'resume-builder',
    previewType: 'resume',
    title: 'Resume Builder — React.js',
    subtitle: 'Interactive ATS Resume Creator',
    category: 'Web Platform',
    featured: false,
    description:
      'Responsive resume builder for creating professional, ATS-friendly resumes through an interactive web interface with customizable templates and live preview.',
    techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'Responsive UI', 'Vercel'],
    liveUrl: 'https://resume-builder-one-zeta-20.vercel.app/',
    githubUrl: 'https://github.com/faizzaidi123/Resume-Builder',
  },
];

export const experiences = [
  {
    id: 'exp-editone',
    role: 'Web Developer',
    organization: 'Edit One International',
    period: 'Current • 1 Year',
    location: 'Delhi NCR, India',
    type: 'Full-Time Experience',
    highlights: [
      'Developing and maintaining MERN Stack web applications and CRM-based solutions.',
      'Building REST APIs and backend services using Node.js and Express.js.',
      'Managing MongoDB databases and supporting application performance improvements.',
      'Working with Git and GitHub for version control and team collaboration.',
    ],
  },
  {
    id: 'exp-ducat',
    role: 'Web Development Intern',
    organization: 'DUCAT',
    period: 'July 2024 – June 2025',
    location: 'Delhi NCR, India',
    type: 'Industrial Internship',
    highlights: [
      'Developed responsive web applications using the MERN Stack.',
      'Created dynamic interfaces with React.js and server-side services with Node.js and Express.js.',
      'Managed MongoDB data and worked on retrieval, indexing, and performance optimization.',
      'Used Git and GitHub for version control and team coordination.',
    ],
  },
];

export const educationList = [
  {
    id: 'edu-btech',
    degree: 'Bachelor of Technology in Computer Science',
    institution: 'Moradabad Institute of Technology, Moradabad',
    period: 'Sep 2021 – May 2025',
    status: 'Completed',
    location: 'Moradabad, India',
    availability: 'Immediate',
    languages: 'English, Hindi',
    description:
      'Completed B.Tech in Computer Science with hands-on focus on Full Stack Web Engineering, Database Management Systems (MongoDB & SQL), RESTful Architecture, and Software Development.',
  },
];

export const services = [
  {
    id: 'srv-fullstack',
    title: 'Full Stack Development',
    icon: 'Layers',
    description:
      'End-to-end MERN stack web applications from database schema design and secure REST APIs to pixel-perfect, interactive React frontends.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
  },
  {
    id: 'srv-frontend',
    title: 'Frontend Development',
    icon: 'Layout',
    description:
      'Responsive, accessible, and animation-rich user interfaces built with React.js, Tailwind CSS, HTML5, CSS3, and modern JavaScript.',
    tags: ['React.js', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    id: 'srv-backend',
    title: 'Backend Development',
    icon: 'Server',
    description:
      'Scalable server architectures with Node.js and Express.js, JWT authentication, role-based access control, and MongoDB optimization.',
    tags: ['Node.js', 'Express.js', 'MongoDB'],
  },
  {
    id: 'srv-api',
    title: 'REST API Integration',
    icon: 'Webhook',
    description:
      'Seamless integration of third-party APIs, CRM customer workflows, serverless proxies, and custom REST endpoints tested via Postman.',
    tags: ['REST APIs', 'CRM Systems', 'Postman'],
  },
  {
    id: 'srv-website',
    title: 'Website Development',
    icon: 'Globe',
    description:
      'Fast, SEO-optimized business websites, portfolios, and landing pages engineered for speed, mobile responsiveness, and Vercel deployment.',
    tags: ['SEO Ready', 'Mobile First', 'Vercel'],
  },
];
