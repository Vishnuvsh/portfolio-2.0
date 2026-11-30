import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useMotionValueEvent,
} from 'framer-motion';
import { ReactLenis, useLenis } from 'lenis/react';
import {
  ArrowRight,
  Download,
  Sparkles,
  Mail,
  Code2,
  CheckCircle2,
  Terminal,
  Copy,
  Check,
  Cpu,
  Briefcase,
  Calendar,
  MapPin,
  Phone,
  Clock,
  Sun,
  Moon,
  Menu,
  X,
  ArrowUp,
  ExternalLink,
  ArrowUpRight,
  Layers,
  Zap,
  Loader,
  ChevronDown,
  Smartphone,
  Laptop,
  Database,
  Server,
  ShieldCheck,
  Activity,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// =====================================================================
// 1. BRAND ICONS (INLINE SVGs)
// =====================================================================
const GithubIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// =====================================================================
// 2. DATA COLLECTIONS
// =====================================================================
const ROLES = [
  'Full-Stack Developer',
  'Python & Django Architect',
  'Problem Solver',
];

const HERO_SOCIALS = [
  { icon: GithubIcon, href: 'https://github.com/Vishnuvsh', label: 'GitHub' },
  { icon: LinkedinIcon, href: 'http://www.linkedin.com/in/vishnu-v-b5256b341', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:vishnuvsh44@gmail.com', label: 'Email' },
];

const PILLARS = [
  {
    icon: Code2,
    title: 'Clean Architecture',
    desc: 'Modular, maintainable Python, SQL, and JavaScript codebases built for clarity, reliability, and scale.',
    color: '#f43f5e',
    badge: 'Programming',
  },
  {
    icon: Layers,
    title: 'Full-Stack Web Systems',
    desc: 'End-to-end development spanning MySQL & PostgreSQL databases, Django, DRF, FastAPI backends, and React UIs.',
    color: '#ff6b6b',
    badge: 'End-to-End',
  },
  {
    icon: Sparkles,
    title: 'Responsive Web Design',
    desc: 'Crafting clean, mobile-first interfaces using HTML5, CSS3, Bootstrap, Tailwind CSS, JavaScript, and React.',
    color: '#fb923c',
    badge: 'Web UI',
  },
  {
    icon: Zap,
    title: 'AI, Data & Automation',
    desc: 'Developing practical AI, computer vision, data, and workflow pipelines with Ollama, OpenCV, Pandas, and n8n.',
    color: '#f59e0b',
    badge: 'AI & Automation',
  },
];

const SKILL_CATEGORIES = [
  {
    name: 'Programming',
    subtitle: 'Core Languages',
    icon: Code2,
    span: 'lg:col-span-4',
    color: 'from-rose-500 via-rose-400 to-amber-500',
    glow: 'rgba(244, 63, 94, 0.35)',
    accent: '#f43f5e',
    skills: ['Python', 'SQL'],
  },
  {
    name: 'Web Development',
    subtitle: 'Frontend & Styling',
    icon: Layers,
    span: 'lg:col-span-4',
    color: 'from-rose-500 via-pink-500 to-orange-400',
    glow: 'rgba(244, 63, 94, 0.35)',
    accent: '#f43f5e',
    skills: ['HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'JavaScript', 'React'],
  },
  {
    name: 'Backend',
    subtitle: 'Frameworks & APIs',
    icon: Server,
    span: 'lg:col-span-4',
    color: 'from-rose-600 via-orange-500 to-amber-500',
    glow: 'rgba(255, 107, 107, 0.35)',
    accent: '#ff6b6b',
    skills: ['Django', 'Django REST Framework (DRF)', 'FastAPI', 'Frappe Framework (Basics)'],
  },
  {
    name: 'Databases',
    subtitle: 'Relational Storage',
    icon: Database,
    span: 'lg:col-span-3',
    color: 'from-emerald-500 to-teal-400',
    glow: 'rgba(16, 185, 129, 0.35)',
    accent: '#10b981',
    skills: ['MySQL', 'PostgreSQL'],
  },
  {
    name: 'Tools & Platforms',
    subtitle: 'DevOps, CI/CD & Hosting',
    icon: Terminal,
    span: 'lg:col-span-6',
    color: 'from-amber-500 to-orange-400',
    glow: 'rgba(245, 158, 11, 0.35)',
    accent: '#f59e0b',
    skills: [
      'Git',
      'GitHub',
      'GitHub Actions',
      'CI/CD',
      'Netlify',
      'Postman',
      'Docker',
      'pythonanywhere',
      'Render',
      'Vercel',
      'n8n',
    ],
  },
  {
    name: 'AI & Libraries',
    subtitle: 'Models, Vision & Data',
    icon: Cpu,
    span: 'lg:col-span-3',
    color: 'from-violet-500 to-fuchsia-500',
    glow: 'rgba(139, 92, 246, 0.35)',
    accent: '#8b5cf6',
    skills: ['Ollama', 'OpenCV', 'Pandas'],
  },
];

const PROJECTS = [
  {
    title: 'AI VIDEO TRANSLATOR',
    subtitle: 'AI Video Dubbing • 2026',
    category: 'AI API',
    tags: ['Web', 'AI API'],
    description: 'Translates and dubs video content across multiple languages with synchronized neural voice synthesis.',
    tech: ['React 19', 'JavaScript', 'AI APIs', 'Node.js'],
    github: 'https://github.com/Vishnuvsh/ai-video-translator',
    live: 'https://ai-video-translator-rouge.vercel.app',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop',
    accent: '#f43f5e',
    device: 'laptop',
  },
  {
    title: 'HOME TRIP MODE',
    subtitle: 'Smart Travel Planner • 2026',
    category: 'Web',
    tags: ['Mobile', '3D'],
    description: 'Smart travel planning app with automated route optimization, checklist management, and real-time updates.',
    tech: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    github: 'https://github.com/Vishnuvsh/home-trip-mode',
    live: 'https://home-trip-mode.vercel.app',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800&auto=format&fit=crop',
    accent: '#ff6b6b',
    device: 'phone',
  },
  {
    title: 'STARTUP VALIDATOR',
    subtitle: 'Market Intelligence • 2026',
    category: 'AI API',
    tags: ['Web', 'AI API'],
    description: 'Automated platform that evaluates startup concepts, analyzes competition, and calculates feasibility scores.',
    tech: ['Next.js', 'TypeScript', 'AI APIs'],
    github: 'https://github.com/Vishnuvsh/ai-startup-validator',
    live: 'https://ai-startup-validator-xi.vercel.app',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=800&auto=format&fit=crop',
    accent: '#10b981',
    device: 'laptop',
  },
  {
    title: 'VISION CONTROLLER',
    subtitle: 'Computer Vision • 2026',
    category: 'Python',
    tags: ['Desktop', 'Python'],
    description: 'Computer vision software controlling desktop and cursor navigation in real-time via camera hand gestures.',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'PyAutoGUI'],
    github: 'https://github.com/Vishnuvsh/ai-vision-computer-controller',
    live: 'https://github.com/Vishnuvsh/ai-vision-computer-controller',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop',
    accent: '#fb923c',
    device: 'laptop',
  },
  {
    title: 'ASSET MANAGEMENT',
    subtitle: 'Enterprise Platform • 2025',
    category: 'Full-Stack',
    tags: ['Full-Stack', 'Django'],
    description: 'Enterprise asset tracking platform with Python REST API backend and responsive React analytics dashboard.',
    tech: ['Python', 'Django', 'React', 'REST APIs'],
    github: 'https://github.com/Vishnuvsh/asset-management-backend',
    live: 'https://asset-management-frontend-ochre.vercel.app',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    accent: '#f59e0b',
    device: 'laptop',
  },
  {
    title: 'E-COMMERCE SYSTEM',
    subtitle: 'Online Store & Admin • 2025',
    category: 'Full-Stack',
    tags: ['Web', 'Full-Stack'],
    description: 'Complete e-commerce platform with product catalogs, shopping cart, checkout workflow, and admin controls.',
    tech: ['Python', 'MySQL', 'HTML', 'Bootstrap'],
    github: 'https://github.com/Vishnuvsh/Ecommerce',
    live: 'https://github.com/Vishnuvsh/Ecommerce',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop',
    accent: '#e11d48',
    device: 'phone',
  },
];

const EXPERIENCES = [
  {
    role: 'Full Stack Developer',
    company: 'Kyle Solutions Private Limited',
    location: 'Kozhikode, Kerala',
    period: 'February 2026 – August 2026',
    type: 'Full-time',
    description:
      'Architecting and deploying a scalable enterprise CRM system and client-facing web applications in live production environments.',
    achievements: [
      'Partnered with cross-functional engineering teams to develop and deploy client-facing applications, significantly enhancing real-time operations of an enterprise Retail POS system.',
      'Engineered reusable React component architectures integrated with Python REST APIs, accelerating feature release cycles by 30%.',
      'Optimized database queries and frontend bundle delivery, boosting core web vitals and end-user accessibility.',
    ],
    skills: ['React', 'Python', 'Tailwind CSS', 'Django REST Framework (DRF)', 'MySQL', 'Git', 'GitHub'],
    color: 'from-rose-500 to-amber-500',
    accent: '#f43f5e',
    accentLight: 'rgba(244, 63, 94, 0.12)',
  },
  {
    role: 'Python Full Stack Developer',
    company: 'Knovista Technologies Pvt. Ltd',
    location: 'Kadavanthra, Kochi',
    period: 'August 2025 – January 2026',
    type: 'Full-time',
    description:
      'Engineered secure backend APIs with JWT-based authentication and executed rigorous requirement analysis, testing, and debugging within an iterative Agile delivery model.',
    achievements: [
      'Implemented JWT-based authentication and authorization mechanisms for secure API access.',
      'Executed requirement analysis, API testing, debugging, and bug fixing to ensure smooth backend operations.',
      'Operated within an Agile development environment, following iterative development and incorporating continuous feedback.',
    ],
    skills: ['Python', 'Django', 'Django REST Framework (DRF)', 'Postman', 'MySQL', 'PostgreSQL', 'Git'],
    color: 'from-amber-500 to-rose-500',
    accent: '#ff6b6b',
    accentLight: 'rgba(255, 107, 107, 0.12)',
  },
  {
    role: 'Junior Python Developer',
    company: 'Doctosmart Edutech Pvt. Ltd',
    location: 'Govt. Cyberpark, Calicut',
    period: 'October 2024 – February 2025',
    type: 'Full-time',
    description:
      'Developed robust backend APIs and handled frontend integration for a comprehensive Clinical Management System, collaborating closely with engineering teams in healthcare tech.',
    achievements: [
      'Developed backend APIs and handled frontend integration for a Clinical Management System.',
      'Collaborated with cross-functional team members using Git and GitHub to deliver a production-ready healthcare solution.',
    ],
    skills: ['Python', 'Django', 'Django REST Framework (DRF)', 'SQL', 'MySQL', 'Git', 'GitHub'],
    color: 'from-emerald-500 to-teal-500',
    accent: '#10b981',
    accentLight: 'rgba(16, 185, 129, 0.12)',
  },
  {
    role: 'Python Developer Intern',
    company: 'Zion IT Pvt. Ltd',
    location: 'Calicut, Kerala',
    period: 'November 2023 – June 2024',
    type: 'Internship',
    description:
      'Supported frontend development tasks and responsive UI styling using HTML, CSS, and Bootstrap, collaborating with senior developers via Git and GitHub.',
    achievements: [
      'Supported frontend tasks with HTML, CSS, and Bootstrap for client web projects.',
      'Collaborated using Git and GitHub for version control and sprint coordination.',
    ],
    skills: ['Python', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'Git', 'GitHub'],
    color: 'from-orange-500 to-amber-500',
    accent: '#fb923c',
    accentLight: 'rgba(251, 146, 60, 0.12)',
  },
];

const ARCHITECTURE_TIERS = [
  {
    id: 'frontend',
    tier: '01 / WEB DEVELOPMENT',
    name: 'Web UI',
    title: 'Modern Responsive Interfaces',
    icon: Code2,
    accent: '#f43f5e',
    summary: 'Clean, responsive interfaces built with HTML5, CSS3, Bootstrap, Tailwind CSS, JavaScript, and React.',
    metrics: [
      { label: 'Core UI', value: 'React • JavaScript' },
      { label: 'Styling', value: 'Tailwind • Bootstrap' },
      { label: 'Markup', value: 'HTML5 • CSS3' },
    ],
    features: [
      'Modular React components with clean JavaScript state flow',
      'Mobile-first layouts crafted with Tailwind CSS and Bootstrap',
      'Semantic HTML5 structure and modern CSS3 styling',
    ],
    chips: ['HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'JavaScript', 'React'],
  },
  {
    id: 'backend',
    tier: '02 / BACKEND LAYER',
    name: 'Backend',
    title: 'API & Business Logic',
    icon: Server,
    accent: '#ff6b6b',
    summary: 'Scalable RESTful APIs and backend services built with Python, Django, Django REST Framework (DRF), FastAPI, and Frappe Framework.',
    metrics: [
      { label: 'Language', value: 'Python • SQL' },
      { label: 'Frameworks', value: 'Django • DRF • FastAPI' },
      { label: 'ERP / Basics', value: 'Frappe Framework' },
    ],
    features: [
      'RESTful API development with Django REST Framework (DRF) and FastAPI',
      'Endpoint testing and debugging workflows via Postman',
      'Foundational custom module work with Frappe Framework (Basics)',
    ],
    chips: ['Python', 'Django', 'Django REST Framework (DRF)', 'FastAPI', 'Frappe Framework (Basics)', 'Postman'],
  },
  {
    id: 'database',
    tier: '03 / DATA & DEVOPS',
    name: 'Data & CI/CD',
    title: 'Databases & Deployment',
    icon: Database,
    accent: '#fb923c',
    summary: 'Structured SQL data modeling in MySQL & PostgreSQL backed by Docker containers, GitHub Actions, and automated CI/CD.',
    metrics: [
      { label: 'Databases', value: 'MySQL • PostgreSQL' },
      { label: 'Containers', value: 'Docker • SQL' },
      { label: 'Automation', value: 'GitHub Actions • CI/CD' },
    ],
    features: [
      'Relational SQL database design and queries in MySQL & PostgreSQL',
      'Version control and automated pipelines using Git, GitHub, and GitHub Actions',
      'Containerized environments with Docker and continuous CI/CD delivery',
    ],
    chips: ['SQL', 'MySQL', 'PostgreSQL', 'Docker', 'Git', 'GitHub', 'GitHub Actions', 'CI/CD'],
  },
  {
    id: 'ai-platforms',
    tier: '04 / AI & PLATFORMS',
    name: 'AI & Cloud',
    title: 'AI Libraries & Hosting',
    icon: Zap,
    accent: '#10b981',
    summary: 'Applied AI, computer vision, data processing, workflow automation, and multi-platform cloud deployments.',
    metrics: [
      { label: 'AI & Vision', value: 'Ollama • OpenCV' },
      { label: 'Data & Flow', value: 'Pandas • n8n' },
      { label: 'Platforms', value: 'Vercel • Render • Netlify' },
    ],
    features: [
      'Local LLM workflows with Ollama, vision tasks with OpenCV, and data analysis with Pandas',
      'Automated workflow integrations orchestrated with n8n',
      'Production hosting on Vercel, Render, Netlify, and pythonanywhere',
    ],
    chips: ['Ollama', 'OpenCV', 'Pandas', 'n8n', 'Vercel', 'Render', 'Netlify', 'pythonanywhere'],
  },
];

// =====================================================================
// 3. BACKGROUND & AMBIENT VISUALS
// =====================================================================
function FloatingParticles() {
  const [particles] = useState(() =>
    Array.from({ length: typeof window !== 'undefined' && window.innerWidth < 768 ? 8 : 18 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 2.8 + 1.2,
      duration: Math.random() * 14 + 16,
      delay: Math.random() * 6,
      color: i % 2 === 0 ? 'var(--color-accent)' : 'var(--color-accent-2)',
    }))
  );

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none" style={{ contain: 'paint' }} aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            bottom: '-4%',
            width: p.size,
            height: p.size,
            background: p.color,
            willChange: 'transform, opacity',
          }}
          animate={{
            y: [0, -1100],
            x: [0, (p.id % 2 === 0 ? 1 : -1) * 25, 0],
            opacity: [0, 0.45, 0.45, 0],
            scale: [0, 1, 1, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}

function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-[-2] overflow-hidden pointer-events-none" style={{ contain: 'paint' }} aria-hidden="true">
      {/* 1. Primary Central Overhead Stage Spotlight */}
      <motion.div
        animate={{ scale: [1, 1.08, 0.96, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-[12%] left-1/2 -translate-x-1/2 w-[70vw] sm:w-[90vw] max-w-[1000px] h-[70vw] sm:h-[90vw] max-h-[1000px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(244, 63, 94, 0.22) 0%, rgba(255, 107, 107, 0.16) 32%, rgba(251, 146, 60, 0.08) 55%, transparent 75%)',
          filter: 'blur(100px)',
          willChange: 'transform, opacity',
        }}
      />
      {/* 2. Stage Left Rim Spotlight */}
      <motion.div
        animate={{ x: [0, 60, -30, 0], y: [0, -40, 30, 0], scale: [1, 1.12, 0.94, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[8%] -left-[18%] w-[65vw] max-w-[800px] h-[65vw] max-h-[800px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(225, 29, 72, 0.17) 0%, rgba(244, 63, 94, 0.09) 42%, transparent 70%)',
          filter: 'blur(120px)',
          willChange: 'transform',
        }}
      />
      {/* 3. Stage Right Fill Spotlight */}
      <motion.div
        animate={{ x: [0, -50, 30, 0], y: [0, 50, -25, 0], scale: [1, 0.92, 1.10, 1] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        className="absolute top-[32%] -right-[18%] w-[70vw] max-w-[850px] h-[70vw] max-h-[850px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255, 107, 107, 0.19) 0%, rgba(251, 113, 133, 0.10) 40%, rgba(251, 146, 60, 0.05) 60%, transparent 75%)',
          filter: 'blur(120px)',
          willChange: 'transform',
        }}
      />
      {/* 4. Stage Floor Wash */}
      <motion.div
        animate={{ x: [0, 40, -30, 0], y: [0, -30, 35, 0], rotate: [0, 90, 180, 360] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'easeInOut', delay: 8 }}
        className="absolute bottom-[6%] left-[12%] w-[60vw] max-w-[750px] h-[60vw] max-h-[750px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(244, 63, 94, 0.15) 0%, rgba(255, 107, 107, 0.08) 45%, transparent 70%)',
          filter: 'blur(110px)',
          willChange: 'transform',
        }}
      />
      {/* 5. Dot-Grid Architectural Matrix */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #f43f5e 1px, transparent 1px)',
          backgroundSize: '46px 46px',
        }}
      />
    </div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[100] origin-left pointer-events-none"
      style={{
        scaleX,
        backgroundImage: 'linear-gradient(90deg, #f43f5e, #ff6b6b, #fb923c, #f43f5e)',
        backgroundSize: '300% 100%',
        animation: 'gradient-shift 3s linear infinite',
      }}
    />
  );
}

function SectionDivider() {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-md mx-auto my-0"
    >
      <div className="section-divider" />
    </motion.div>
  );
}

// =====================================================================
// 4. MICRO-INTERACTION COMPONENTS
// =====================================================================
function RoleMorpher({ roles, className = 'text-gradient' }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [roles.length]);

  return (
    <span className="relative inline-flex items-center overflow-hidden h-[1.4em] align-middle">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ y: 20, opacity: 0, filter: 'blur(4px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: -20, opacity: 0, filter: 'blur(4px)' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className={`font-bold tracking-tight inline-block whitespace-nowrap ${className}`}
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function MagneticButton({ href, children, variant = 'primary', onClick, ...props }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 20 });
  const springY = useSpring(y, { stiffness: 220, damping: 20 });
  const lenis = useLenis();

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.28);
    y.set((e.clientY - cy) * 0.28);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (href && href.startsWith('#')) {
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(href, { offset: -60, duration: 1.2 });
      } else {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const cls = variant === 'primary'
    ? 'relative inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-2xl bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-2)] text-white font-semibold shadow-lg shadow-[var(--color-accent)]/25 hover:shadow-xl hover:shadow-[var(--color-accent)]/45 active:scale-[0.98] transition-all overflow-hidden group cursor-pointer text-sm sm:text-base'
    : 'relative inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-2xl glass-premium border border-[var(--color-border)] text-[var(--color-text-main)] font-semibold hover:border-[var(--color-accent)]/50 hover:text-[var(--color-accent)] active:scale-[0.98] transition-all overflow-hidden group cursor-pointer text-sm sm:text-base';

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={handleClick}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
      className={cls}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
      {variant === 'primary' && (
        <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity" />
      )}
    </motion.a>
  );
}

// =====================================================================
// 5. NAVBAR
// =====================================================================
function Navbar({ theme, toggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');
  const { scrollY } = useScroll();
  const lenis = useLenis();

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 50);
  });

  useEffect(() => {
    const sections = navLinks.map(l => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    if (lenis) {
      if (href === '#' || href === '') {
        lenis.scrollTo(0, { duration: 1.2 });
      } else {
        lenis.scrollTo(href, { offset: -60, duration: 1.2 });
      }
    } else {
      if (href === '#' || href === '') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-3.5 glass-premium shadow-lg shadow-black/5 dark:shadow-black/30'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between max-w-6xl">
        <a
          href="#"
          onClick={(e) => handleNavClick(e, '#')}
          className="relative text-xl font-extrabold tracking-tight text-[var(--color-text-main)] group cursor-pointer"
        >
          <span className="text-gradient">Vishnu</span>
          <span className="text-[var(--color-accent-2)]">.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative px-4 py-2 text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] transition-colors rounded-xl group cursor-pointer"
            >
              {link.name}
              <span className="absolute inset-0 rounded-xl bg-[var(--color-accent)]/0 group-hover:bg-[var(--color-accent)]/8 transition-all duration-300" />
              {activeLink === link.href.slice(1) && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, var(--color-accent), var(--color-accent-2))',
                    boxShadow: '0 0 10px rgba(244, 63, 94, 0.5)',
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </a>
          ))}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="ml-2 p-2.5 rounded-xl bg-[var(--color-secondary)] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-all cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {/* CTA Button */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="ml-3 px-6 py-2.5 rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-2)] text-white text-sm font-semibold shadow-lg shadow-[var(--color-accent)]/25 hover:shadow-[var(--color-accent)]/50 transition-all cursor-pointer"
          >
            Let's Talk
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-[var(--color-secondary)] text-[var(--color-text-muted)]"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] transition-colors"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-premium border-b border-[var(--color-border)] px-6 py-5 flex flex-col gap-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="py-2 text-base font-semibold text-[var(--color-text-main)] hover:text-[var(--color-accent)] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="mt-2 text-center py-3 rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-2)] text-white font-semibold shadow-md"
            >
              Let's Talk
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

// =====================================================================
// 6. HERO SECTION (MODERN EDITORIAL BENTO + GSAP & FRAMER MOTION 3D)
// =====================================================================
const HERO_FOCUS_STACKS = [
  'Python • Django • React',
  'FastAPI • DRF • SQL',
  'MySQL • PostgreSQL',
  'Docker • CI/CD • n8n',
  'Ollama • OpenCV • Pandas',
];

const HERO_METRICS = [
  { value: '~1 Year', label: 'Experience', sub: 'CRM, POS & Healthcare' },
  { value: '15+', label: 'Projects Built', sub: 'Production Apps' },
  { value: '100%', label: 'Delivery', sub: 'Clean Architecture' },
];

function HeroTelemetryBar() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const railRef = useRef(null);
  const mouseX = useMotionValue(-150);
  const mouseY = useMotionValue(-150);
  const glowBeam = useMotionTemplate`radial-gradient(220px circle at ${mouseX}px ${mouseY}px, rgba(244, 63, 94, 0.16), transparent 75%)`;

  const handleMouseMove = (e) => {
    if (!railRef.current) return;
    const rect = railRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div
      ref={railRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setHoveredIdx(null);
        mouseX.set(-150);
        mouseY.set(-150);
      }}
      className="hero-anim relative w-full max-w-xl rounded-2xl p-[1px] overflow-hidden shadow-[0_12px_36px_-12px_rgba(15,23,42,0.08)] dark:shadow-[0_12px_36px_-12px_rgba(0,0,0,0.5)]"
    >
      {/* Subtle Animated Conic Border Accent */}
      <div className="absolute inset-0 conic-beam-border opacity-45 pointer-events-none" />
      <div className="absolute inset-0 rounded-2xl border border-[var(--color-border)]/80 pointer-events-none" />

      <div className="relative rounded-[15px] bg-[var(--color-bg-surface)]/85 backdrop-blur-xl grid grid-cols-3 divide-x divide-[var(--color-border)]/60 overflow-hidden">
        {/* Cursor Spotlight Inside Rail */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{ background: glowBeam }}
        />

        {HERO_METRICS.map((stat, i) => (
          <div
            key={stat.label}
            onMouseEnter={() => setHoveredIdx(i)}
            className="relative px-3 py-3 sm:px-5 sm:py-4 text-left cursor-default transition-colors"
          >
            {hoveredIdx === i && (
              <motion.div
                layoutId="hero-telemetry-pill"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-1 rounded-xl bg-[var(--color-accent)]/[0.06] border border-[var(--color-accent)]/20 pointer-events-none"
              />
            )}
            <div className="relative z-10">
              <div className="flex items-baseline gap-1.5">
                <span className="text-base sm:text-2xl font-black text-gradient tracking-tight">
                  {stat.value}
                </span>
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-[var(--color-text-main)] mt-0.5 truncate">
                {stat.label}
              </div>
              <div className="text-[10px] font-mono text-[var(--color-text-muted)] truncate hidden sm:block mt-0.5">
                {stat.sub}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const ORBIT_NODES = [
  { icon: Code2, color: '#f43f5e', label: 'Frontend & Python', pos: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2' },
  { icon: Server, color: '#ff6b6b', label: 'Django & FastAPI', pos: 'top-1/2 right-0 translate-x-1/2 -translate-y-1/2' },
  { icon: Database, color: '#10b981', label: 'MySQL & PostgreSQL', pos: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2' },
  { icon: Cpu, color: '#fb923c', label: 'AI & Automation', pos: 'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2' },
];

function HeroPortraitCard({ scrollYProgress, onContactClick }) {
  const scopeRef = useRef(null);
  const stageRef = useRef(null);
  const [focusIdx, setFocusIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const springProgress = useSpring(scrollYProgress, { stiffness: 85, damping: 24, restDelta: 0.001 });
  const portraitY = useTransform(springProgress, [0, 1], [0, 48]);

  const mouseRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 190, damping: 24 });
  const mouseRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 190, damping: 24 });

  const imgShiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [12, -12]), { stiffness: 180, damping: 25 });
  const imgShiftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), { stiffness: 180, damping: 25 });

  const smoothGlareX = useSpring(glareX, { stiffness: 220, damping: 28 });
  const smoothGlareY = useSpring(glareY, { stiffness: 220, damping: 28 });

  const holographicGlare = useMotionTemplate`radial-gradient(230px circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(255, 255, 255, 0.34), rgba(244, 63, 94, 0.14) 45%, transparent 72%)`;

  useEffect(() => {
    const timer = setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % HERO_FOCUS_STACKS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  useGSAP(() => {
    // 1. Staggered portal entrance
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro
      .from('.portal-stage-enter', { scale: 0.86, opacity: 0, duration: 0.9 })
      .from('.portal-img', { scale: 1.15, duration: 1.15, ease: 'power2.out' }, '-=0.7')
      .from('.portal-dock', { y: 18, opacity: 0, duration: 0.6 }, '-=0.6')
      .from('.orbit-node', { scale: 0, opacity: 0, stagger: 0.08, duration: 0.5, ease: 'back.out(1.7)' }, '-=0.5');

    // 2. Continuous liquid-morphing organic silhouette via GSAP
    const morphShapes = [
      '44% 56% 58% 42% / 46% 42% 58% 54%',
      '58% 42% 44% 56% / 54% 56% 44% 46%',
      '48% 52% 62% 38% / 40% 58% 42% 60%',
      '39% 61% 48% 52% / 55% 43% 57% 45%',
      '44% 56% 58% 42% / 46% 42% 58% 54%',
    ];

    const morphTl = gsap.timeline({ repeat: -1 });
    morphShapes.slice(1).forEach((shape) => {
      morphTl.to('.portal-morph', {
        borderRadius: shape,
        duration: 3.6,
        ease: 'sine.inOut',
      });
    });

    // 3. Organic idle vertical float (independent wrapper)
    gsap.to('.gsap-float-stage', {
      y: -9,
      duration: 3.4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // 4. Dual ambient aura pulses
    gsap.to('.aura-orb-1', {
      x: 26,
      y: -20,
      scale: 1.1,
      duration: 5.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
    gsap.to('.aura-orb-2', {
      x: -24,
      y: 22,
      scale: 0.92,
      duration: 6.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // 5. Periodic diagonal glass sheen sweep
    gsap.fromTo(
      '.portrait-sheen',
      { xPercent: -140, opacity: 0 },
      {
        xPercent: 250,
        opacity: 0.45,
        duration: 1.4,
        ease: 'power2.inOut',
        repeat: -1,
        repeatDelay: 4.2,
      }
    );
  }, { scope: scopeRef });

  const handleMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <div
      ref={scopeRef}
      className="relative flex flex-col items-center justify-center my-6 lg:my-0 mx-auto select-none"
      style={{ perspective: 1200 }}
    >
      {/* Dual GSAP Animated Ambient Mesh Orbs */}
      <div
        className="aura-orb-1 absolute -top-6 -left-6 w-56 h-56 rounded-full pointer-events-none opacity-45 dark:opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(244, 63, 94, 0.35), transparent 70%)' }}
      />
      <div
        className="aura-orb-2 absolute -bottom-6 -right-6 w-56 h-56 rounded-full pointer-events-none opacity-40 dark:opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(251, 146, 60, 0.32), transparent 70%)' }}
      />

      {/* GSAP Float Layer */}
      <div className="gsap-float-stage">
        {/* Framer Motion 3D Interactive Stage */}
        <motion.div
          ref={stageRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            y: portraitY,
            rotateX: mouseRotateX,
            rotateY: mouseRotateY,
            transformStyle: 'preserve-3d',
          }}
          className="portal-stage-enter relative w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] lg:w-[400px] lg:h-[400px] flex items-center justify-center group"
        >
          {/* Outer Rotating Precision SVG Gyroscope Ring */}
          <svg
            viewBox="0 0 400 400"
            className="absolute inset-0 w-full h-full animate-spin-slow pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="gyro-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#ff6b6b" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#fb923c" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            <circle
              cx="200"
              cy="200"
              r="192"
              fill="none"
              stroke="url(#gyro-grad)"
              strokeWidth="1.5"
              strokeDasharray="68 24 14 24"
              strokeLinecap="round"
            />
          </svg>

          {/* Inner Counter-Rotating Dashed Halo Ring */}
          <div className="absolute inset-4 rounded-full border border-dashed border-[var(--color-accent)]/30 animate-ring-ccw pointer-events-none" />

          {/* Orbiting Satellite Tech Badges */}
          <div className="absolute inset-1 animate-orbit pointer-events-none">
            {ORBIT_NODES.map((node, i) => {
              const Icon = node.icon;
              return (
                <div key={i} className={`orbit-node absolute ${node.pos}`}>
                  <div className="animate-orbit-reverse">
                    <div
                      title={node.label}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full glass-premium border border-white/80 dark:border-white/15 shadow-lg flex items-center justify-center backdrop-blur-xl transition-transform duration-300 group-hover:scale-110"
                      style={{ color: node.color }}
                    >
                      <Icon size={16} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Top-Right Compact Status Pill */}
          <div
            className="absolute top-3 right-3 sm:top-4 sm:right-5 z-30"
            style={{ transform: 'translateZ(26px)' }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-premium border border-emerald-500/25 shadow-md text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 backdrop-blur-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              AVAILABLE
            </span>
          </div>

          {/* Central Liquid-Morphing Portal Portrait */}
          <div
            className="portal-morph relative w-[210px] h-[210px] sm:w-[270px] sm:h-[270px] lg:w-[300px] lg:h-[300px] p-[3px] shadow-[0_24px_65px_-14px_rgba(244,63,94,0.38)] transition-shadow duration-500 group-hover:shadow-[0_30px_80px_-12px_rgba(244,63,94,0.5)]"
            style={{
              borderRadius: '44% 56% 58% 42% / 46% 42% 58% 54%',
              background: 'linear-gradient(135deg, #f43f5e 0%, #ff6b6b 50%, #fb923c 100%)',
              transform: 'translateZ(14px)',
            }}
          >
            <div
              className="portal-morph relative w-full h-full overflow-hidden bg-[var(--color-bg-surface)]"
              style={{ borderRadius: '44% 56% 58% 42% / 46% 42% 58% 54%' }}
            >
              <motion.img
                src={`${import.meta.env.BASE_URL}profile.jpg`}
                alt="Vishnu V - Full-Stack Developer"
                style={{ x: imgShiftX, y: imgShiftY, scale: 1.07 }}
                className="portal-img w-full h-full object-cover object-top filter contrast-[1.04] brightness-[1.01]"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.style.background = 'linear-gradient(135deg, #f43f5e 0%, #ff6b6b 50%, #fb923c 100%)';
                }}
              />

              {/* GSAP Diagonal Light Sweep */}
              <div
                className="portrait-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.36), transparent)',
                }}
              />

              {/* Framer Motion Holographic Cursor Glare */}
              <motion.div
                className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                  isHovered ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ background: holographicGlare }}
              />

              {/* Subtle Bottom Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Bottom Floating Frosted Command Capsule */}
          <div
            className="portal-dock absolute -bottom-3 sm:-bottom-2 left-1/2 -translate-x-1/2 z-30 w-[265px] sm:w-[310px]"
            style={{ transform: 'translateZ(34px)' }}
          >
            <div className="glass-premium rounded-2xl px-3.5 py-2.5 border border-white/80 dark:border-white/15 shadow-[0_16px_40px_-10px_rgba(15,23,42,0.2)] dark:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.7)] flex items-center justify-between gap-2.5 backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setFocusIdx((prev) => (prev + 1) % HERO_FOCUS_STACKS.length)}
                className="text-left min-w-0 flex-1 cursor-pointer group/focus"
                title="Click to cycle stack focus"
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--color-text-muted)] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
                  <span>Vishnu V • Focus</span>
                </div>
                <div className="relative h-4 sm:h-5 overflow-hidden mt-0.5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={HERO_FOCUS_STACKS[focusIdx]}
                      initial={{ y: 12, opacity: 0, filter: 'blur(3px)' }}
                      animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                      exit={{ y: -12, opacity: 0, filter: 'blur(3px)' }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="text-xs font-bold text-[var(--color-text-main)] group-hover/focus:text-[var(--color-accent)] transition-colors truncate"
                    >
                      {HERO_FOCUS_STACKS[focusIdx]}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </button>

              <motion.button
                type="button"
                onClick={onContactClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-2)] text-white text-xs font-semibold shadow-md shadow-[var(--color-accent)]/30 hover:shadow-[var(--color-accent)]/50 transition-all cursor-pointer flex-shrink-0 group/hire"
              >
                <span>Hire Me</span>
                <ArrowRight size={13} className="transition-transform duration-200 group-hover/hire:translate-x-0.5" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Hero() {
  const heroRef = useRef(null);
  const leftScopeRef = useRef(null);
  const lenis = useLenis();
  const [emailCopied, setEmailCopied] = useState(false);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });

  useGSAP(() => {
    gsap.from('.hero-anim', {
      y: 22,
      opacity: 0,
      duration: 0.75,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform',
    });
  }, { scope: leftScopeRef });

  const handleScrollTo = (target) => {
    if (lenis) {
      lenis.scrollTo(target, { offset: -60, duration: 1.2 });
    } else {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = (e) => {
    e.preventDefault();
    if (navigator?.clipboard) {
      navigator.clipboard.writeText('vishnuvsh44@gmail.com');
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2400);
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[92vh] flex flex-col justify-between pt-24 sm:pt-28 pb-8 px-4 sm:px-6 lg:px-12 xl:px-16 overflow-hidden"
    >
      {/* Subtle Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-[var(--color-accent)]/7 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[460px] h-[460px] bg-[var(--color-accent-2)]/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10 my-auto py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">

          {/* Left Column: Clean Editorial Identity + Unified Telemetry Rail */}
          <div ref={leftScopeRef} className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">

            {/* Compact Role Eyebrow Bar */}
            <div className="hero-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)]/85 backdrop-blur-md shadow-2xs mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-mono font-semibold text-[var(--color-text-muted)]">
                <RoleMorpher roles={ROLES} className="text-[var(--color-accent)]" />
              </span>
            </div>

            {/* Editorial Display Headline */}
            <h1 className="hero-anim text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-black tracking-tight leading-[1.06] text-[var(--color-text-main)] mb-5">
              Building reliable web products with{' '}
              <span className="text-gradient">Vishnu V</span>
              <span className="text-[var(--color-accent)]">.</span>
            </h1>

            {/* Focused Summary */}
            <p className="hero-anim text-base sm:text-lg text-[var(--color-text-muted)] max-w-xl leading-relaxed mb-8 font-normal">
              Full-Stack Developer crafting resilient{' '}
              <span className="text-[var(--color-text-main)] font-semibold border-b border-[var(--color-accent)]/35">Python</span>,{' '}
              <span className="text-[var(--color-text-main)] font-semibold border-b border-[var(--color-accent)]/35">Django</span> &amp;{' '}
              <span className="text-[var(--color-text-main)] font-semibold border-b border-[var(--color-accent)]/35">FastAPI</span> backends
              paired with modern{' '}
              <span className="text-[var(--color-text-main)] font-semibold border-b border-[var(--color-accent-2)]/40">React</span> interfaces.
            </p>

            {/* Sleek Action Command Bar + Unified Social Capsule */}
            <div className="hero-anim flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-9 w-full">
              <MagneticButton href="#projects" variant="primary">
                <span>Explore Work</span>
                <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-1" />
              </MagneticButton>
              <MagneticButton
                href="https://resilient-genie-df3d71.netlify.app/VishnuV%20-%20Python%20Developer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                <Download size={16} className="transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>Download CV</span>
              </MagneticButton>

              {/* Unified Glass Social Capsule */}
              <div className="inline-flex items-center p-1 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)]/80 backdrop-blur-md shadow-2xs gap-0.5">
                {HERO_SOCIALS.map((social) => {
                  if (social.label === 'Email') {
                    return (
                      <motion.button
                        key={social.label}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={handleCopyEmail}
                        title={emailCopied ? 'Email Copied!' : 'Copy Email (vishnuvsh44@gmail.com)'}
                        aria-label="Copy Email Address"
                        className="relative flex items-center justify-center w-9 h-9 rounded-xl text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-colors cursor-pointer"
                      >
                        {emailCopied ? <Check size={16} className="text-emerald-500" /> : <social.icon size={16} />}
                        {emailCopied && (
                          <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-mono whitespace-nowrap shadow-md">
                            COPIED!
                          </span>
                        )}
                      </motion.button>
                    );
                  }
                  return (
                    <motion.a
                      key={social.label}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.94 }}
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={social.label}
                      className="flex items-center justify-center w-9 h-9 rounded-xl text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-colors cursor-pointer"
                    >
                      <social.icon size={16} />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Unified Glass Telemetry Bar (Replaces 3 Static Boxes) */}
            <HeroTelemetryBar />
          </div>

          {/* Right Column: Orbital Liquid-Morphing Portal */}
          <div className="lg:col-span-5">
            <HeroPortraitCard
              scrollYProgress={scrollYProgress}
              onContactClick={() => handleScrollTo('#contact')}
            />
          </div>

        </div>
      </div>

      {/* Minimal Kinetic Scroll Cue */}
      <div className="relative z-10 flex justify-center pt-4">
        <button
          type="button"
          onClick={() => handleScrollTo('#about')}
          className="group inline-flex flex-col items-center gap-1.5 text-[10px] font-mono font-semibold tracking-[0.2em] uppercase text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
        >
          <span>Scroll</span>
          <span className="w-5 h-8 rounded-full border border-[var(--color-border)] group-hover:border-[var(--color-accent)]/50 flex justify-center pt-1.5 transition-colors">
            <motion.span
              animate={{ y: [0, 9, 0], opacity: [1, 0.35, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-1.5 rounded-full bg-[var(--color-accent)]"
            />
          </span>
        </button>
      </div>
    </section>
  );
}

// =====================================================================
// 7. ABOUT SECTION (INTERACTIVE ARCHITECTURE MATRIX & PIPELINE)
// =====================================================================
function About() {
  const [activeTierIdx, setActiveTierIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const activeTier = ARCHITECTURE_TIERS[activeTierIdx];

  const handleCopyStack = () => {
    const stackSummary = `Vishnu V - Technical Skills Stack:
• Programming: Python, SQL
• Web Development: HTML5, CSS3, Bootstrap, Tailwind CSS, JavaScript, React
• Backend: Django, Django REST Framework (DRF), FastAPI, Frappe Framework (Basics)
• Databases: MySQL, PostgreSQL
• Tools & Platforms: Git, GitHub, GitHub Actions, CI/CD, Netlify, Postman, Docker, pythonanywhere, Render, Vercel, n8n
• AI & Libraries: Ollama, OpenCV, Pandas
Status: Open for Full-Stack Developer Opportunities`;
    navigator.clipboard.writeText(stackSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="py-16 sm:py-24 md:py-32 relative overflow-hidden">
      {/* Dynamic Ambient Spotlight matching active tier */}
      <div
        className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none transition-colors duration-700 opacity-20 dark:opacity-25"
        style={{ backgroundColor: activeTier.accent }}
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-12 relative z-10 max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/8 text-xs font-semibold text-[var(--color-accent)] mb-3.5 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
            Engineering Philosophy &amp; Methodology
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--color-text-main)] tracking-tight mb-3">
            Architecting for <span className="text-gradient">Precision &amp; Scale</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed max-w-2xl mx-auto font-normal">
            An intuitive view of how I bridge normalized relational schemas, secure API gateways, and tactile user interfaces into cohesive production systems.
          </p>
        </motion.div>

        {/* Bento Grid Row 1: Interactive System Architecture vs Executive Thesis */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Card 1: Interactive Architecture Blueprint Console (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-surface)]/90 backdrop-blur-xl shadow-xl overflow-hidden flex flex-col justify-between group hover:border-[var(--color-accent)]/40 transition-all duration-300 relative"
          >
            {/* Window Chrome Header */}
            <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-[var(--color-border)]/70 bg-[var(--color-secondary)]/50">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                <span className="ml-2 text-xs font-mono font-medium text-[var(--color-text-muted)] flex items-center gap-1.5">
                  <Terminal size={13} className="text-[var(--color-accent)]" />
                  architecture.matrix.sys
                </span>
              </div>
              <button
                onClick={handleCopyStack}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-medium text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-colors cursor-pointer"
                aria-label="Copy stack summary"
              >
                {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                <span>{copied ? 'Copied!' : 'Copy Stack'}</span>
              </button>
            </div>

            {/* Architecture Pipeline Flow Stepper */}
            <div className="px-4 sm:px-6 pt-5 pb-3 border-b border-[var(--color-border)]/50 bg-black/[0.01] dark:bg-white/[0.01]">
              <div className="text-[10px] uppercase font-mono font-bold tracking-widest text-[var(--color-text-muted)] mb-3 flex items-center justify-between">
                <span>Production Pipeline Flow</span>
                <span className="text-[var(--color-accent)] flex items-center gap-1">
                  <Activity size={11} className="animate-pulse" /> Live Telemetry
                </span>
              </div>

              {/* Responsive Stepper Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ARCHITECTURE_TIERS.map((tier, idx) => {
                  const isActive = idx === activeTierIdx;
                  const Icon = tier.icon;
                  return (
                    <button
                      key={tier.id}
                      onClick={() => setActiveTierIdx(idx)}
                      className={`relative flex flex-col p-2.5 sm:p-3 rounded-2xl text-left transition-all duration-300 cursor-pointer border ${
                        isActive
                          ? 'border-[var(--color-accent)]/50 bg-white dark:bg-zinc-900 shadow-md scale-[1.02]'
                          : 'border-[var(--color-border)]/60 bg-[var(--color-secondary)]/40 hover:border-[var(--color-border)] hover:bg-[var(--color-secondary)]/80'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-1.5">
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs shadow-xs"
                          style={{
                            background: isActive
                              ? tier.accent
                              : 'var(--color-border)',
                            color: isActive ? '#fff' : 'var(--color-text-muted)',
                          }}
                        >
                          <Icon size={14} />
                        </div>
                        <span className="text-[9px] font-mono font-bold text-[var(--color-text-muted)]">
                          0{idx + 1}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-[var(--color-text-main)] truncate">
                        {tier.name}
                      </span>
                      <span className="text-[10px] text-[var(--color-text-muted)] truncate">
                        {tier.metrics[0].value}
                      </span>

                      {/* Active Indicator Bar */}
                      {isActive && (
                        <motion.div
                          layoutId="pipeline-active-indicator"
                          className="absolute -bottom-[1px] left-3 right-3 h-[2px] rounded-full"
                          style={{ background: tier.accent }}
                          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Tier Dynamic Showcase Body */}
            <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTier.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Tier Label & Title */}
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className="text-[11px] font-mono font-bold tracking-wider uppercase flex items-center gap-1.5"
                      style={{ color: activeTier.accent }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: activeTier.accent }} />
                      {activeTier.tier}
                    </span>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-black/[0.04] dark:bg-white/[0.06] text-[var(--color-text-muted)]">
                      Tier {activeTierIdx + 1} of {ARCHITECTURE_TIERS.length}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--color-text-main)] mb-2 tracking-tight flex items-center gap-2.5">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white flex-shrink-0 shadow-xs"
                      style={{ background: activeTier.accent }}
                    >
                      <activeTier.icon size={16} />
                    </div>
                    <span>{activeTier.title}</span>
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed mb-4 font-normal">
                    {activeTier.summary}
                  </p>

                  {/* 3-Column Technical Metric HUD */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-3 p-3 sm:p-3.5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.05] dark:border-white/[0.06] mb-4">
                    {activeTier.metrics.map((m, i) => (
                      <div key={i} className="text-left px-1">
                        <div className="text-[10px] uppercase font-mono tracking-wider text-[var(--color-text-muted)] truncate">
                          {m.label}
                        </div>
                        <div
                          className="text-xs sm:text-sm font-bold text-[var(--color-text-main)] truncate mt-0.5"
                          style={{ color: i === 0 ? activeTier.accent : undefined }}
                        >
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Key Production Features */}
                  <div className="space-y-2 mb-5">
                    {activeTier.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-[var(--color-text-muted)]">
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                          style={{ backgroundColor: activeTier.accent }}
                        />
                        <span className="leading-relaxed">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {activeTier.chips.map((chip) => (
                      <span
                        key={chip}
                        className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium bg-black/[0.03] dark:bg-white/[0.05] text-[var(--color-text-main)] border border-black/[0.05] dark:border-white/[0.06] hover:border-[var(--color-accent)]/30 transition-colors"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Status Terminal Bar */}
            <div className="px-5 py-3 border-t border-[var(--color-border)]/70 bg-[var(--color-secondary)]/30 flex items-center justify-between text-xs text-[var(--color-text-muted)]">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] font-medium">All 4 Tiers Fully Integrated</span>
              </span>
              <span className="font-mono text-[11px] hidden sm:inline text-[var(--color-text-muted)]">
                Python • Django • FastAPI • React • PostgreSQL
              </span>
            </div>
          </motion.div>

          {/* Card 2: Executive Engineering Narrative (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-surface)]/90 backdrop-blur-xl p-6 sm:p-8 shadow-xl flex flex-col justify-between group hover:border-[var(--color-accent)]/40 transition-all duration-300 relative overflow-hidden"
          >
            {/* Top decorative glow */}
            <div className="absolute top-0 right-0 w-44 h-44 bg-[var(--color-accent)]/8 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)] mb-3.5 px-3 py-1 rounded-full bg-[var(--color-accent)]/8 border border-[var(--color-accent)]/20">
                <Cpu size={14} />
                Background &amp; Expertise
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text-main)] mb-3 leading-snug tracking-tight">
                Bridging backend stability with frontend finesse.
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-4">
                Based in Kerala, India, I specialize in full-stack architecture that scales effortlessly. My passion lies in taking ideas from raw database schemas to polished, responsive, and animated user experiences.
              </p>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-6">
                Whether implementing complex RESTful services in Python/Django or crafting buttery-smooth interactive components in React, I focus on velocity, maintainability, and client satisfaction.
              </p>

              {/* 4 Connected HUD Metric Tiles */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { title: '~1 Year', label: 'Production Software', color: '#f43f5e' },
                  { title: '15+ Shipped', label: 'Full-Stack Apps', color: '#ff6b6b' },
                  { title: 'Django & FastAPI', label: 'DRF & Frappe APIs', color: '#fb923c' },
                  { title: 'React & AI', label: 'Ollama, OpenCV & n8n', color: '#10b981' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.05] dark:border-white/[0.06] hover:border-[var(--color-accent)]/40 hover:bg-[var(--color-accent)]/[0.02] transition-all duration-300"
                  >
                    <div className="text-base sm:text-lg font-extrabold tracking-tight" style={{ color: item.color }}>
                      {item.title}
                    </div>
                    <div className="text-[11px] font-medium text-[var(--color-text-muted)] mt-0.5 truncate">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[var(--color-border)]/70 flex items-center gap-3 relative z-10">
              <a
                href="#projects"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-md active:scale-[0.98] transition-all cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-hover) 100%)',
                }}
              >
                <span>View Shipped Work</span>
                <ArrowRight size={13} />
              </a>
              <a
                href="https://resilient-genie-df3d71.netlify.app/VishnuV%20-%20Python%20Developer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl font-semibold text-xs text-[var(--color-text-main)] bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] border border-black/[0.06] dark:border-white/[0.08] transition-colors cursor-pointer"
              >
                <Download size={13} />
                <span>CV</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bento Row 2: 4 Pillars Capability Deck */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-6">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)]/85 backdrop-blur-md p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-300 group relative overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 shadow-xs"
                  style={{ background: `${pillar.color}15`, color: pillar.color }}
                >
                  <pillar.icon size={20} />
                </div>
                <div className="text-[11px] font-mono font-bold tracking-wider uppercase mb-1" style={{ color: pillar.color }}>
                  {pillar.badge}
                </div>
                <h4 className="text-base font-bold text-[var(--color-text-main)] mb-1.5">
                  {pillar.title}
                </h4>
                <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
              <div
                className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: pillar.color }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// 8. SKILLS SECTION (CLEAN CATEGORIZED BENTO MATRIX)
// =====================================================================
function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const visibleCategories =
    activeCategory === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.name === activeCategory);

  const allSkills = SKILL_CATEGORIES.flatMap((c) => c.skills);

  return (
    <section id="skills" className="py-16 sm:py-28 relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-[var(--color-accent)]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-12 relative max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.08] border border-black/[0.06] dark:border-white/[0.1] backdrop-blur-md mb-3 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
            <span className="text-[11px] font-semibold tracking-wider uppercase text-[var(--color-accent)]">
              Tech Stack
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--color-text-main)] mb-3 tracking-tight">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-[var(--color-text-muted)] text-sm sm:text-base leading-relaxed">
            Core languages, frameworks, databases, and deployment tools I use in production.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-10 sm:mb-12">
          {['All', ...SKILL_CATEGORIES.map((c) => c.name)].map((tabName) => {
            const isActive = activeCategory === tabName;
            const matchedCat = SKILL_CATEGORIES.find((c) => c.name === tabName);
            const activeGradient = matchedCat?.color || 'from-[var(--color-accent)] to-[var(--color-accent-2)]';
            const activeGlow = matchedCat?.glow || 'rgba(244, 63, 94, 0.35)';

            return (
              <button
                key={tabName}
                onClick={() => setActiveCategory(tabName)}
                className={`relative px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 overflow-hidden cursor-pointer ${
                  isActive
                    ? 'text-white shadow-md'
                    : 'text-[var(--color-text-muted)] border border-[var(--color-border)] bg-[var(--color-bg-surface)]/85 hover:text-[var(--color-text-main)] hover:border-[var(--color-accent)]/35'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-cat-bg"
                    className={`absolute inset-0 bg-gradient-to-r ${activeGradient} rounded-xl`}
                    style={{ boxShadow: `0 4px 18px ${activeGlow}` }}
                  />
                )}
                <span className="relative z-10">{tabName}</span>
              </button>
            );
          })}
        </div>

        {/* Categorized Bento Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className={
              activeCategory === 'All'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5'
                : 'max-w-3xl mx-auto'
            }
          >
            {visibleCategories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`${
                    activeCategory === 'All' ? cat.span : 'w-full'
                  } rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-surface)]/90 backdrop-blur-xl p-5 sm:p-6 shadow-sm hover:shadow-xl hover:border-[var(--color-accent)]/35 transition-all duration-300 relative overflow-hidden flex flex-col justify-between group`}
                >
                  {/* Top hairline glow */}
                  <div
                    className="absolute inset-x-0 top-0 h-[2px] opacity-80"
                    style={{ background: `linear-gradient(90deg, transparent, ${cat.accent}, transparent)` }}
                  />

                  <div>
                    {/* Category Header */}
                    <div className="flex items-center justify-between gap-3 mb-5 pb-3.5 border-b border-[var(--color-border)]/60">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center shadow-2xs flex-shrink-0"
                          style={{ background: `${cat.accent}15`, color: cat.accent }}
                        >
                          <Icon size={18} />
                        </div>
                        <div>
                          <h3 className="text-base sm:text-lg font-extrabold text-[var(--color-text-main)] tracking-tight leading-tight">
                            {cat.name}
                          </h3>
                          <p className="text-[11px] font-medium text-[var(--color-text-muted)]">
                            {cat.subtitle}
                          </p>
                        </div>
                      </div>

                      <span
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold border"
                        style={{
                          backgroundColor: `${cat.accent}10`,
                          color: cat.accent,
                          borderColor: `${cat.accent}25`,
                        }}
                      >
                        {String(cat.skills.length).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Clean Skill Pills */}
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((skillName) => (
                        <motion.span
                          key={skillName}
                          whileHover={{ y: -2 }}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)]/75 text-xs sm:text-sm font-semibold text-[var(--color-text-main)] hover:border-[var(--color-accent)]/50 hover:bg-[var(--color-bg-surface)] transition-all duration-200 shadow-2xs cursor-default"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: cat.accent }}
                          />
                          <span>{skillName}</span>
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Marquee Ticker */}
        <div className="mt-12 sm:mt-16 relative overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--color-bg-base)] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--color-bg-base)] to-transparent z-10 pointer-events-none" />
          <div className="flex gap-3 sm:gap-4 animate-marquee whitespace-nowrap">
            {[...allSkills, ...allSkills].map((name, idx) => (
              <span
                key={idx}
                className="inline-flex items-center px-4 py-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)]/70 backdrop-blur-sm text-xs sm:text-sm text-[var(--color-text-muted)] font-medium flex-shrink-0 hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]/50 transition-colors"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// 9. PROJECTS SECTION (INTERACTIVE SPOTLIGHT SHOWCASE)
// =====================================================================
function Projects() {
  const [activeIdx, setActiveIdx] = useState(0);
  const project = PROJECTS[activeIdx];

  return (
    <section id="projects" className="py-20 sm:py-24 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--color-accent)]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-12 relative max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.08] border border-black/[0.06] dark:border-white/[0.1] backdrop-blur-md mb-3 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
            <span className="text-[11px] font-semibold tracking-wider uppercase text-[var(--color-accent)]">
              Selected Works
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text-main)] mb-2 tracking-tight">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Production apps, AI integrations, and full-stack platforms.
          </p>
        </motion.div>

        {/* Spotlight Showcase Area */}
        <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-surface)]/80 dark:bg-[#0c0f15]/80 backdrop-blur-xl overflow-hidden shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* Left: Large Image Preview */}
            <div className="relative h-64 sm:h-80 lg:h-[420px] overflow-hidden bg-zinc-900">
              <AnimatePresence mode="wait">
                <motion.img
                  key={project.title}
                  src={project.image}
                  alt={project.title}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent lg:from-transparent lg:via-transparent lg:to-[var(--color-bg-surface)]/30 dark:lg:to-[#0c0f15]/40 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

              {/* Floating number badge */}
              <div className="absolute top-4 left-4">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeIdx}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3 }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/50 backdrop-blur-lg border border-white/15 text-white/90 text-xs font-mono font-bold shadow-lg"
                  >
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: project.accent, boxShadow: `0 0 8px ${project.accent}` }} />
                    #{String(activeIdx + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* Category badge on image */}
              <div className="absolute bottom-4 left-4">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={project.category}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.3 }}
                    className="px-3 py-1 rounded-lg bg-black/50 backdrop-blur-lg border border-white/15 text-[11px] font-semibold text-white/90 shadow-md"
                  >
                    {project.category}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Right: Project Details */}
            <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-1"
                >
                  {/* Subtitle */}
                  <span
                    className="text-[11px] font-mono font-bold tracking-wider uppercase"
                    style={{ color: project.accent || 'var(--color-accent)' }}
                  >
                    {project.subtitle}
                  </span>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text-main)] mt-2 mb-3 tracking-tight leading-tight">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-black/[0.04] dark:bg-white/[0.06] text-[var(--color-text-main)] border border-black/[0.06] dark:border-white/[0.08]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-5 border-t border-[var(--color-border)]/60">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white active:scale-[0.97] transition-all cursor-pointer"
                  style={{
                    background: `linear-gradient(135deg, ${project.accent || 'var(--color-accent)'} 0%, var(--color-accent-hover) 100%)`,
                    boxShadow: `0 4px 16px ${project.accent ? `${project.accent}35` : 'rgba(244,63,94,0.3)'}`,
                  }}
                >
                  <span>Live Demo</span>
                  <ExternalLink size={13} />
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs text-[var(--color-text-main)] bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] border border-black/[0.06] dark:border-white/[0.08] active:scale-[0.97] transition-all cursor-pointer"
                  aria-label={`Source code for ${project.title}`}
                >
                  <GithubIcon size={14} />
                  <span>Code</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom: Project Selector Thumbnails */}
          <div className="border-t border-[var(--color-border)]/60 px-4 sm:px-6 py-4 bg-[var(--color-secondary)]/40 dark:bg-black/20">
            <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide snap-x snap-mandatory">
              {PROJECTS.map((p, i) => {
                const isActive = i === activeIdx;
                return (
                  <button
                    key={p.title}
                    onClick={() => setActiveIdx(i)}
                    className={`relative flex-shrink-0 snap-start rounded-xl overflow-hidden transition-all duration-300 cursor-pointer group/thumb ${
                      isActive
                        ? 'ring-2 shadow-lg scale-[1.02]'
                        : 'opacity-60 hover:opacity-90 hover:scale-[1.01]'
                    }`}
                    style={{
                      ringColor: isActive ? p.accent : 'transparent',
                      ['--tw-ring-color']: isActive ? p.accent : 'transparent',
                    }}
                  >
                    <div className="w-28 sm:w-32 h-16 sm:h-20 relative">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className={`absolute inset-0 transition-all duration-300 ${isActive ? 'bg-black/10' : 'bg-black/40 group-hover/thumb:bg-black/25'}`} />

                      {/* Active indicator */}
                      {isActive && (
                        <motion.div
                          layoutId="project-active-indicator"
                          className="absolute bottom-0 left-0 right-0 h-0.5"
                          style={{ background: p.accent }}
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                    </div>

                    {/* Thumb label */}
                    <div className={`absolute bottom-1.5 left-1.5 right-1.5 flex items-center gap-1 ${isActive ? '' : ''}`}>
                      <span className={`text-[9px] font-bold text-white truncate drop-shadow-sm ${isActive ? 'opacity-100' : 'opacity-80'}`}>
                        {p.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// 10. EXPERIENCE SECTION (CONNECTED ARCHITECTURAL CAREER STREAM)
// =====================================================================
function Experience() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="experience" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[var(--color-accent)]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-[var(--color-accent-2)]/6 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-12 relative max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.08] border border-black/[0.06] dark:border-white/[0.1] backdrop-blur-md mb-3 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
            <span className="text-[11px] font-semibold tracking-wider uppercase text-[var(--color-accent)]">
              Career Trajectory
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--color-text-main)] mb-3 tracking-tight">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-[var(--color-text-muted)] text-sm sm:text-base leading-relaxed">
            Engineering contributions, production milestones, and architectural impact across 4 technology organizations.
          </p>
        </motion.div>

        {/* 3 Bento Career Stat Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-14"
        >
          <div className="p-4 sm:p-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)]/80 backdrop-blur-md shadow-xs flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center font-bold">
              <Briefcase size={20} />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-gradient">~1 Year</div>
              <div className="text-xs font-semibold text-[var(--color-text-main)]">Production Full-Stack</div>
              <div className="text-[11px] text-[var(--color-text-muted)]">Python, Django &amp; React</div>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)]/80 backdrop-blur-md shadow-xs flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
              <Layers size={20} />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-gradient">4 Companies</div>
              <div className="text-xs font-semibold text-[var(--color-text-main)]">CRM, POS &amp; Healthcare</div>
              <div className="text-[11px] text-[var(--color-text-muted)]">Kozhikode, Kochi &amp; Cyberpark</div>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)]/80 backdrop-blur-md shadow-xs flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-gradient">100% Shipped</div>
              <div className="text-xs font-semibold text-[var(--color-text-main)]">High-Availability APIs</div>
              <div className="text-[11px] text-[var(--color-text-muted)]">Agile Sprint Delivery</div>
            </div>
          </div>
        </motion.div>

        {/* Luminous Connected Career Stream (Dropdown Accordion) */}
        <div className="relative pl-6 sm:pl-10 space-y-5 sm:space-y-6">
          {/* Vertical Glowing Track Spine */}
          <div className="absolute left-[11px] sm:left-[15px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-[var(--color-accent)] via-[var(--color-accent-2)] to-amber-500/30" />

          {EXPERIENCES.map((exp, index) => {
            const isFirst = index === 0;
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative"
              >
                {/* Milestone Node on the Track */}
                <div className="absolute -left-[30px] sm:-left-[42px] top-6 z-20">
                  <div
                    className={`w-6 h-6 rounded-full border-2 border-[var(--color-bg-base)] shadow-md flex items-center justify-center transition-transform duration-300 ${
                      isOpen ? 'scale-110' : 'hover:scale-125'
                    }`}
                    style={{ background: exp.accent }}
                  >
                    {isFirst ? (
                      <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    )}
                  </div>
                </div>

                {/* Modern Collapsible Career Card */}
                <div
                  className={`rounded-3xl border bg-[var(--color-bg-surface)]/90 backdrop-blur-xl shadow-sm transition-all duration-300 relative overflow-hidden group ${
                    isOpen
                      ? 'border-[var(--color-accent)]/40 shadow-xl'
                      : 'border-[var(--color-border)] hover:border-[var(--color-accent)]/35 hover:shadow-md'
                  }`}
                >
                  {/* Subtle top hairline highlight */}
                  <div
                    className={`absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
                      isOpen ? 'opacity-90' : 'opacity-40 group-hover:opacity-75'
                    }`}
                    style={{ background: `linear-gradient(90deg, transparent, ${exp.accent}, transparent)` }}
                  />

                  {/* Clickable Dropdown Header */}
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full text-left p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                        <h3 className="text-lg sm:text-xl font-extrabold text-[var(--color-text-main)] tracking-tight">
                          {exp.role}
                        </h3>
                        <span
                          className="px-2.5 py-0.5 rounded-full text-xs font-bold"
                          style={{ background: `${exp.accent}15`, color: exp.accent }}
                        >
                          {exp.type}
                        </span>
                        {isFirst && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            LATEST ROLE
                          </span>
                        )}
                      </div>

                      <div className="text-sm sm:text-base font-semibold text-[var(--color-accent)]">
                        {exp.company}
                      </div>
                    </div>

                    {/* Right Side: Metadata Pills + Dropdown Chevron */}
                    <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
                      <div className="flex flex-wrap sm:flex-col sm:items-end gap-1.5 text-xs text-[var(--color-text-muted)] font-mono">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/[0.03] dark:bg-white/[0.05] border border-[var(--color-border)]/50">
                          <Calendar size={12} className="text-[var(--color-accent)]" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/[0.03] dark:bg-white/[0.05] border border-[var(--color-border)]/50">
                          <MapPin size={12} className="text-[var(--color-accent)]" />
                          {exp.location}
                        </span>
                      </div>

                      <span
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                          isOpen
                            ? 'bg-[var(--color-accent)]/12 border-[var(--color-accent)]/35 text-[var(--color-accent)] rotate-180'
                            : 'bg-black/[0.03] dark:bg-white/[0.05] border-[var(--color-border)] text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] group-hover:border-[var(--color-accent)]/35'
                        }`}
                      >
                        <ChevronDown size={18} />
                      </span>
                    </div>
                  </button>

                  {/* Smooth Expandable Dropdown Body */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-[var(--color-border)]/60">
                          {/* Role Mission Summary */}
                          <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed mb-5 font-normal">
                            {exp.description}
                          </p>

                          {/* Key Production Accomplishments */}
                          <div className="mb-6 space-y-2.5 bg-black/[0.015] dark:bg-white/[0.02] p-4 sm:p-5 rounded-2xl border border-[var(--color-border)]/50">
                            <div className="text-[11px] font-mono font-bold tracking-wider uppercase text-[var(--color-text-muted)] mb-2 flex items-center gap-1.5">
                              <CheckCircle2 size={13} className="text-[var(--color-accent)]" />
                              <span>Key Architectural Contributions</span>
                            </div>
                            {exp.achievements.map((ach, i) => (
                              <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--color-text-main)] font-normal leading-relaxed">
                                <span
                                  className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                                  style={{ backgroundColor: exp.accent }}
                                />
                                <span>{ach}</span>
                              </div>
                            ))}
                          </div>

                          {/* Tech Stack Chips */}
                          <div>
                            <div className="text-[10px] font-mono uppercase text-[var(--color-text-muted)] mb-2 tracking-wider">
                              Technologies &amp; Architecture:
                            </div>
                            <div className="flex flex-wrap gap-1.5 sm:gap-2">
                              {exp.skills.map((s) => (
                                <span
                                  key={s}
                                  className="px-2.5 py-1 text-xs font-mono font-medium rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-base)] text-[var(--color-text-main)] hover:border-[var(--color-accent)]/50 transition-colors"
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// 11. CONTACT SECTION
// =====================================================================
function Contact() {
  const [submitState, setSubmitState] = useState('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText('vishnuvsh44@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitState('loading');
    setTimeout(() => setSubmitState('success'), 1200);
    setTimeout(() => setSubmitState('idle'), 4000);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl sm:rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] relative"
        >
          {/* Left Panel */}
          <div className="lg:w-2/5 p-6 sm:p-12 lg:p-14 bg-gradient-to-br from-[var(--color-accent)] via-[var(--color-accent-2)] to-[var(--color-accent)] text-white relative overflow-hidden flex flex-col justify-between">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold text-white mb-6 border border-white/20">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
                Available for New Projects
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 leading-tight tracking-tight">
                Let's build <br /> something <span className="italic font-normal underline decoration-white/40">extraordinary.</span>
              </h2>
              <p className="text-white/85 text-sm sm:text-base mb-10 max-w-sm font-light leading-relaxed">
                Whether you have an upcoming project, a full-time role, or an architectural challenge, my inbox is always open.
              </p>

              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center border border-white/20 shadow-sm backdrop-blur-sm flex-shrink-0">
                    <Mail size={18} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-white/70 font-semibold tracking-wider uppercase mb-0.5">Email</p>
                    <div className="flex items-center gap-2">
                      <a href="mailto:vishnuvsh44@gmail.com" className="text-sm sm:text-base font-semibold hover:text-white/80 transition-colors truncate">
                        vishnuvsh44@gmail.com
                      </a>
                      <button onClick={handleCopyEmail} className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition-colors cursor-pointer text-white" title="Copy Email">
                        {copiedEmail ? <Check size={13} className="text-emerald-300" /> : <Copy size={13} />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center border border-white/20 shadow-sm backdrop-blur-sm flex-shrink-0">
                    <Phone size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-white/70 font-semibold tracking-wider uppercase mb-0.5">Direct Call</p>
                    <a href="tel:+916282195381" className="text-sm sm:text-base font-semibold hover:text-white/80 transition-colors">
                      +91 6282195381
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center border border-white/20 shadow-sm backdrop-blur-sm flex-shrink-0">
                    <MapPin size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-white/70 font-semibold tracking-wider uppercase mb-0.5">Location &amp; Timezone</p>
                    <p className="text-sm sm:text-base font-semibold">Vadakara, Kerala, India</p>
                    <p className="text-xs text-white/75 mt-0.5 flex items-center gap-1">
                      <Clock size={11} /> UTC +5:30 (IST) • Rapid response
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-12 pt-6 border-t border-white/20 flex flex-col gap-3">
              <p className="text-xs text-white/80 font-semibold tracking-wider uppercase">Direct Profiles</p>
              <div className="flex gap-3">
                <a href="https://github.com/Vishnuvsh" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/20 hover:bg-white hover:text-[var(--color-accent)] transition-all cursor-pointer">
                  <GithubIcon size={18} />
                </a>
                <a href="http://www.linkedin.com/in/vishnu-v-b5256b341" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/20 hover:bg-white hover:text-[var(--color-accent)] transition-all cursor-pointer">
                  <LinkedinIcon size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Panel: Form */}
          <div className="lg:w-3/5 p-6 sm:p-12 lg:p-14 bg-[var(--color-bg-surface)] relative flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-accent)]/8 text-xs font-semibold text-[var(--color-accent)] mb-4 border border-[var(--color-accent)]/20">
                <Sparkles size={12} />
                Direct Inquiry
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text-main)] mb-2 tracking-tight">
                Send me a message
              </h3>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] mb-8">
                Fill out the form below and I'll get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">First Name *</label>
                    <input type="text" required className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)]/50 focus:border-[var(--color-accent)] outline-none text-sm text-[var(--color-text-main)]" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)]/50 focus:border-[var(--color-accent)] outline-none text-sm text-[var(--color-text-main)]" placeholder="Doe" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Email *</label>
                    <input type="email" required className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)]/50 focus:border-[var(--color-accent)] outline-none text-sm text-[var(--color-text-main)]" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Phone</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)]/50 focus:border-[var(--color-accent)] outline-none text-sm text-[var(--color-text-main)]" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Subject *</label>
                  <input type="text" required className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)]/50 focus:border-[var(--color-accent)] outline-none text-sm text-[var(--color-text-main)]" placeholder="Project Opportunity" />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Message *</label>
                  <textarea rows={4} required className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)]/50 focus:border-[var(--color-accent)] outline-none text-sm text-[var(--color-text-main)] resize-none" placeholder="Tell me about your project or role..." />
                </div>

                <AnimatePresence mode="wait">
                  {submitState === 'success' ? (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="p-4 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium border border-emerald-500/20 text-sm flex items-center gap-2.5">
                      <CheckCircle2 size={18} />
                      Thank you! Your message has been sent successfully.
                    </motion.div>
                  ) : (
                    <button
                      type="submit"
                      disabled={submitState === 'loading'}
                      className="self-start px-8 py-3.5 rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-2)] text-white font-semibold shadow-lg shadow-[var(--color-accent)]/25 hover:shadow-xl hover:shadow-[var(--color-accent)]/45 transition-all cursor-pointer flex items-center gap-2 text-sm disabled:opacity-70"
                    >
                      {submitState === 'loading' ? (
                        <>
                          <Loader size={16} className="animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <ArrowRight size={16} />
                        </>
                      )}
                    </button>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// =====================================================================
// 12. FOOTER
// =====================================================================
function Footer() {
  const lenis = useLenis();

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative py-14 border-t border-[var(--color-border)] bg-[var(--color-bg-surface)]/50 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="text-xl font-extrabold tracking-tight text-gradient block mb-1">
              Vishnu<span className="text-[var(--color-accent-2)]">.</span>
            </span>
            <p className="text-xs sm:text-sm text-[var(--color-text-muted)]">
              Crafting digital experiences that matter with Python, Django &amp; React.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://github.com/Vishnuvsh" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]/50 transition-colors">
              <GithubIcon size={17} />
            </a>
            <a href="http://www.linkedin.com/in/vishnu-v-b5256b341" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]/50 transition-colors">
              <LinkedinIcon size={17} />
            </a>
            <button onClick={scrollToTop} className="p-2.5 rounded-xl border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]/50 transition-colors cursor-pointer" title="Back to top">
              <ArrowUp size={17} />
            </button>
          </div>
        </div>

        <div className="text-center text-[11px] text-[var(--color-text-muted)] mt-8 pt-6 border-t border-[var(--color-border)]/50">
          © {new Date().getFullYear()} Vishnu V. All rights reserved. Built with React &amp; Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}

// =====================================================================
// 13. MAIN APP (SINGLE-PAGE ALL-IN-ONE ARCHITECTURE)
// =====================================================================
export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio-theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.6,
        infinite: false,
      }}
    >
      <div className="relative w-full overflow-x-hidden min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-main)] transition-colors duration-300">
        <ScrollProgress />
        <AnimatedBackground />
        <FloatingParticles />
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main>
          <Hero />
          <SectionDivider />
          <About />
          <SectionDivider />
          <Skills />
          <SectionDivider />
          <Projects />
          <SectionDivider />
          <Experience />
          <SectionDivider />
          <Contact />
        </main>

        <Footer />
      </div>
    </ReactLenis>
  );
}
