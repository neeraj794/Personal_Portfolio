import React, { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValue,
  useMotionTemplate
} from 'framer-motion';
import {
  Code,
  Cloud,
  Brain,
  Database,
  Server,
  Mail,
  X,
  Layers,
  Zap,
  Award,
  Send,
  Download,
  Cpu,
  Share2,
  GitBranch,
  Box,
  Menu,
  Phone,
  MapPin,
  ArrowRight,
  Sparkles,
  GraduationCap,
  Check,
  Copy,
  ExternalLink,
  Briefcase,
  Terminal,
  CheckCircle2,
  Calendar,
  Wrench,
  Globe,
  HardDrive
} from 'lucide-react';

// Inline SVG brand icons (removed in newer lucide-react versions)
const Github = ({ className = 'w-5 h-5', ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ className = 'w-5 h-5', ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// Custom NK Monogram Brand Logo
const BrandLogo = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="nav-nk-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0f1714" />
        <stop offset="100%" stopColor="#050807" />
      </linearGradient>
      <linearGradient id="nav-nk-border" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#34d399" />
        <stop offset="55%" stopColor="#14b8a6" />
        <stop offset="100%" stopColor="#f59e0b" />
      </linearGradient>
      <linearGradient id="nav-nk-n" x1="15" y1="20" x2="29" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#6ee7b7" />
      </linearGradient>
      <linearGradient id="nav-nk-k" x1="37" y1="20" x2="49" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10b981" />
        <stop offset="100%" stopColor="#fbbf24" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#nav-nk-bg)" stroke="url(#nav-nk-border)" strokeWidth="2.5" />
    <path d="M15 44V20L29 44V20" stroke="url(#nav-nk-n)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M37 20V44M49 20L38 32L49 44" stroke="url(#nav-nk-k)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="51" cy="13" r="2.5" fill="#fbbf24" />
  </svg>
);

// ==========================================
// DATA CONFIGURATION (Synced with Resume)
// ==========================================

const ROLES = [
  'Software Engineer',
  'Python Developer',
  'Python & Django Full Stack Developer',
  'React.js Frontend Developer',
  'AWS Certified Cloud Practitioner'
];

const HERO_STATS = [
  { value: '99.3%', label: 'AI Model Accuracy' },
  { value: '3+', label: 'Full-Stack Apps' },
  { value: 'AWS', label: 'CLF-C02 Certified' },
  { value: '100%', label: 'On-Time Delivery' }
];

const TECHNICAL_ARSENAL = [
  {
    icon: Code,
    color: '#10b981',
    title: 'Full Stack Development',
    desc: 'Building scalable web apps end-to-end with Python, Django, Django REST Framework, React.js, and SQL databases.'
  },
  {
    icon: Brain,
    color: '#f59e0b',
    title: 'AI & Deep Learning',
    desc: 'Fine-tuning CNN architectures like EfficientNetB0 and exposing real-time inference via REST APIs.'
  },
  {
    icon: Cloud,
    color: '#14b8a6',
    title: 'AWS Cloud & Deployment',
    desc: 'AWS Certified Cloud Practitioner (CLF-C02) deploying responsive apps via Git, GitHub, Vercel, and Netlify.'
  }
];

const CORE_COMPETENCIES = [
  {
    category: 'Languages & Frontend',
    items: [
      { name: 'Python', type: 'img', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'JavaScript', type: 'img', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'React.js', type: 'img', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'HTML5', type: 'img', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS3', type: 'img', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { name: 'SQL', type: 'icon', icon: Database }
    ]
  },
  {
    category: 'Frameworks & APIs',
    items: [
      { name: 'Django', type: 'img', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg', invert: true },
      { name: 'Django REST', type: 'icon', icon: Server },
      { name: 'REST APIs', type: 'icon', icon: Share2 },
      { name: 'React Router', type: 'icon', icon: GitBranch },
      { name: 'Axios', type: 'icon', icon: Zap },
      { name: 'Postman', type: 'img', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg' }
    ]
  },
  {
    category: 'Databases, Cloud & AI',
    items: [
      { name: 'MySQL', type: 'img', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'SQLite', type: 'img', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg' },
      { name: 'Django ORM', type: 'icon', icon: Layers },
      { name: 'AWS (CLF-C02)', type: 'icon', icon: Cloud },
      { name: 'CNN / EfficientNetB0', type: 'icon', icon: Brain },
      { name: 'Git & GitHub', type: 'img', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' }
    ]
  },
  {
    category: 'Software Fundamentals',
    items: [
      { name: 'OOP', type: 'icon', icon: Box },
      { name: 'DSA', type: 'icon', icon: Cpu },
      { name: 'OS', type: 'icon', icon: HardDrive },
      { name: 'Networking', type: 'icon', icon: Globe },
      { name: 'SDLC & Agile', type: 'icon', icon: Wrench },
      { name: 'Testing & Debugging', type: 'icon', icon: CheckCircle2 },
      { name: 'Auth & CRUD', type: 'icon', icon: Terminal }
    ]
  }
];

const EXPERIENCE = [
  {
    role: 'Python Full Stack Developer Trainee',
    organization: 'QSpiders Training Institute, Bengaluru',
    period: 'Jun 2026 – Nov 2026',
    highlights: [
      'Engineered and deployed 3+ full-stack web applications integrating Python backends, responsive frontends, and SQL databases.',
      'Delivered 5+ project modules with 100% on-time completion using Git, GitHub, and Agile SDLC workflows.',
      'Executed 4+ mini-projects covering authentication, Django ORM queries, REST APIs, and systematic debugging.'
    ],
    tags: ['Python', 'Django', 'REST APIs', 'SQL', 'React.js', 'Agile SDLC']
  }
];

const EDUCATION = [
  {
    period: '2023 – 2025',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Bangalore University, Bengaluru',
    badge: 'Postgraduate'
  },
  {
    period: '2020 – 2023',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Vasavi Jnana Peetha First Grade College',
    badge: 'Undergraduate'
  }
];

const CERTIFICATIONS = [
  {
    title: 'AWS Certified Cloud Practitioner (CLF-C02)',
    issuer: 'TATA STRIVE',
    color: '#10b981',
    file: 'AWS-Certificate.pdf'
  },
  {
    title: 'Machine Learning Using Python',
    issuer: 'Simplilearn / SkillUp',
    color: '#f59e0b',
    file: 'ML-Certificate.pdf'
  },
  {
    title: 'Introduction to Artificial Intelligence',
    issuer: 'Simplilearn / SkillUp',
    color: '#2dd4bf',
    file: 'AI-Certificate.pdf'
  }
];

const PROJECT_FILTERS = ['All', 'Python & Django', 'React & Frontend', 'AI / ML'];

const PROJECTS = [
  {
    id: 1,
    title: "Alzheimer's Multi-Class Classification",
    category: 'AI / ML',
    filterKeys: ['All', 'AI / ML', 'Python & Django'],
    highlight: '99.30% Accuracy',
    desc: 'Fine-tuned an EfficientNetB0 deep learning model on MRI scans and exposed real-time image inference through a Django REST API and web UI.',
    tags: ['Python', 'Django', 'REST API', 'EfficientNetB0', 'CNN'],
    githubLink: 'https://github.com/neeraj794/AlzheimersDiseasePrediction_FlaskWebApp',
    features: [
      'Fine-tuned EfficientNetB0 transfer-learning model achieving 99.30% validation accuracy on MRI scans.',
      'Exposed the trained AI model via a clean Django REST API for real-time image inference.',
      'Multi-class classification across cognitive impairment stages with an intuitive web interface.',
      'End-to-end preprocessing pipeline ensuring reliable predictions.'
    ],
    challenges:
      'Subtle inter-class visual variations in brain MRI scans made classification challenging. Applied transfer learning with EfficientNetB0, careful validation tuning, and decoupled API inference to maintain both accuracy and responsiveness.'
  },
  {
    id: 2,
    title: 'Cartify – E-Commerce Web App',
    category: 'React & Frontend',
    filterKeys: ['All', 'React & Frontend'],
    highlight: 'React SPA',
    desc: 'Developed a responsive e-commerce single-page application using React Router and cart state management integrated with RESTful JSON Server endpoints.',
    tags: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'JSON Server'],
    githubLink: 'https://github.com/neeraj794/cartify',
    features: [
      'Responsive single-page application architecture powered by react-router-dom.',
      'Dynamic product listing, category filtering, and interactive shopping cart state management.',
      'RESTful JSON Server backend integration for seamless CRUD and product data fetching.',
      'Clean, mobile-friendly storefront layout with smooth user flows.'
    ],
    challenges:
      'Synchronizing cart quantities, totals, and filtered views smoothly across routes. Implemented structured React state management and modular REST API calls for predictable updates.'
  },
  {
    id: 3,
    title: 'Conventional Hall Management Web App',
    category: 'Python & Django',
    filterKeys: ['All', 'Python & Django'],
    highlight: '0% Double-Booking',
    desc: 'Architected a full-stack booking platform with user registration, slot scheduling, session authentication, and an admin dashboard.',
    tags: ['Python', 'Django', 'SQLite', 'HTML5', 'CSS3', 'JavaScript'],
    githubLink: 'https://github.com/neeraj794/Conventional-Hall-Web-App',
    features: [
      'Full-stack hall booking system with user registration and real-time slot scheduling.',
      'Dedicated Admin Dashboard for managing bookings, approvals, and hall schedules.',
      'Enforced session authentication and complete CRUD workflows using Django ORM.',
      'Validated with functional tests to guarantee 0% double-booking errors.'
    ],
    challenges:
      'Preventing overlapping reservations during peak booking periods. Built strict server-side slot validation and comprehensive functional tests to eliminate scheduling conflicts.'
  },
  {
    id: 4,
    title: 'Personal Developer Portfolio',
    category: 'React & Frontend',
    filterKeys: ['All', 'React & Frontend'],
    highlight: 'Live on Vercel',
    desc: 'Designed a responsive dark-mode developer portfolio with interactive project showcases, downloadable resume PDFs, and automated CI/CD deployment.',
    tags: ['Vite', 'React.js', 'HTML5', 'CSS3', 'GitHub', 'Vercel'],
    githubLink: 'https://github.com/neeraj794/Personal_Portfolio',
    liveLink: 'https://personal-portfolio-eight-chi-41.vercel.app/',
    features: [
      'Modern dark-mode glassmorphism UI with smooth Framer Motion micro-interactions.',
      'Interactive project case study modals and category filtering.',
      'Hosted on Vercel via GitHub with downloadable resume and certification credentials.',
      'Fully responsive layout optimized for desktop, tablet, and mobile devices.'
    ],
    challenges:
      'Balancing rich motion aesthetics with fast load performance. Used lightweight vector icons, GPU-accelerated transforms, and Vite bundling.'
  }
];

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' }
];

// ==========================================
// ANIMATION VARIANTS
// ==========================================

const fadeUpVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const scaleCardVariant = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
};

// ==========================================
// BACKGROUND & UTILITY COMPONENTS
// ==========================================

function BackgroundEffects() {
  // Interactive cursor spotlight that smoothly follows pointer movement
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(16, 185, 129, 0.12), transparent 75%)`;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#060908]">
      {/* Subtle obsidian-emerald grid */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #10b981 1px, transparent 1px), linear-gradient(to bottom, #10b981 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      {/* Interactive Mouse Spotlight */}
      <motion.div className="absolute inset-0" style={{ background: spotlight }} />

      {/* Drifting Ambient Glow Blobs */}
      <motion.div
        animate={{ x: [0, 45, -25, 0], y: [0, 60, 20, 0], scale: [1, 1.12, 0.95, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -left-24 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] rounded-full bg-emerald-600/20 blur-[120px]"
      />
      <motion.div
        animate={{ x: [0, -50, 25, 0], y: [0, -40, 30, 0], scale: [1, 1.15, 0.9, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -bottom-24 -right-24 w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] rounded-full bg-amber-500/15 blur-[120px]"
      />
      <motion.div
        animate={{ x: [0, 30, -30, 0], y: [0, -35, 35, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        className="absolute top-[42%] left-[38%] w-[300px] h-[300px] rounded-full bg-teal-600/20 blur-[110px]"
      />
    </div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-400 origin-left z-50"
    />
  );
}

function SectionHeading({ title, subtitle }) {
  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="text-center mb-12"
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-50 mb-4">
        {title}
      </h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-amber-400 mx-auto rounded-full origin-center"
      />
      {subtitle && (
        <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-base sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

// ==========================================
// NAVIGATION
// ==========================================

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Programmatic smooth scroll so Framer Motion's closing menu doesn't cancel mobile anchor jumps
  const handleNavClick = (e, href, isMobile = false) => {
    e.preventDefault();
    if (isMobile) {
      setMobileOpen(false);
    }

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (!element) return;

    const scrollToTarget = () => {
      const navbarOffset = 80;
      const top =
        element.getBoundingClientRect().top + window.scrollY - navbarOffset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: 'smooth'
      });
    };

    if (isMobile) {
      // Allow the mobile drawer close animation to finish before scrolling
      setTimeout(scrollToTarget, 220);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#060908]/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-lg shadow-emerald-950/25'
          : 'bg-[#060908]/60 backdrop-blur-md border-b border-white/5 py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <motion.a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home', mobileOpen)}
          whileHover={{ scale: 1.03 }}
          className="text-xl sm:text-2xl font-extrabold tracking-tight text-white flex items-center gap-3"
        >
          <BrandLogo className="w-9 h-9 drop-shadow-[0_0_10px_rgba(16,185,129,0.35)]" />
          Neeraj Kumar D
        </motion.a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href, false)}
              className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-emerald-400 to-amber-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <motion.a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact', false)}
            whileHover={{ scale: 1.05, y: -1 }}
            whileTap={{ scale: 0.96 }}
            className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-emerald-500 to-teal-600 shadow-md shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-shadow"
          >
            Contact Me
          </motion.a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="lg:hidden p-2.5 rounded-xl text-slate-200 hover:text-emerald-400 hover:bg-white/5 transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Animated Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-[#0a0f0d]/95 backdrop-blur-2xl border-b border-white/10"
          >
            <div className="px-6 py-6 flex flex-col items-center gap-3.5">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={(e) => handleNavClick(e, link.href, true)}
                  className="w-full text-center py-2 text-base font-medium text-slate-300 hover:text-emerald-400 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact', true)}
                className="w-full max-w-xs text-center mt-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/25"
              >
                Contact Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ==========================================
// HERO SECTION (With Animated Profile Photo)
// ==========================================

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-28 pb-16 sm:pt-32 lg:pt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content (7 cols) */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1"
          >
            <motion.div
              variants={fadeUpVariant}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-sm font-semibold mb-5"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
              </span>
              Open to Entry-Level Software Engineer Roles
            </motion.div>

            <motion.h1
              variants={fadeUpVariant}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight bg-gradient-to-br from-white via-emerald-100 to-amber-200 bg-clip-text text-transparent pb-2"
            >
              Neeraj Kumar D
            </motion.h1>

            {/* Cycling Role Animation */}
            <motion.div
              variants={fadeUpVariant}
              className="h-10 sm:h-11 mt-1 mb-5 flex items-center justify-center lg:justify-start overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.h2
                  key={ROLES[roleIndex]}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="text-xl sm:text-2xl font-semibold text-emerald-400"
                >
                  {ROLES[roleIndex]}
                </motion.h2>
              </AnimatePresence>
            </motion.div>

            <motion.p
              variants={fadeUpVariant}
              className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8"
            >
              Entry-level Software Engineer and{' '}
              <span className="text-slate-200 font-medium">
                AWS Certified Cloud Practitioner
              </span>{' '}
              trained in full-stack development with{' '}
              <span className="text-amber-300 font-medium">
                Python, Django, React.js, REST APIs, and SQL
              </span>
              . Passionate about building, testing, and deploying scalable web applications.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUpVariant}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-shadow"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.a
                href={`${import.meta.env.BASE_URL}Neeraj_Kumar_D_ResumePython.pdf`}
                download="Neeraj_Kumar_D_Resume.pdf"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-100 bg-white/[0.04] border border-white/10 hover:border-amber-400/50 hover:bg-white/[0.08] backdrop-blur-md transition-colors"
              >
                Download Resume
                <Download className="w-4 h-4" />
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeUpVariant}
              className="mt-8 flex items-center justify-center lg:justify-start gap-4"
            >
              {[
                {
                  href: 'https://www.linkedin.com/in/neerajkumard887',
                  icon: Linkedin,
                  label: 'LinkedIn',
                  external: true
                },
                {
                  href: 'https://github.com/neeraj794',
                  icon: Github,
                  label: 'GitHub',
                  external: true
                },
                {
                  href: 'mailto:neerajkumard887@gmail.com',
                  icon: Mail,
                  label: 'Email',
                  external: false
                }
              ].map((social) => {
                const IconComp = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    whileHover={{ y: -4, scale: 1.12 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-emerald-400 hover:border-emerald-400/40 transition-colors"
                  >
                    <IconComp className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Animated Profile Photo Showcase (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2"
          >
            <div className="relative flex items-center justify-center">
              {/* Outer Rotating Gradient Halo */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-3 rounded-full bg-gradient-to-tr from-emerald-400 via-teal-400 to-amber-400 opacity-60 blur-md"
              />

              {/* Subtle Dashed Orbit Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-6 rounded-full border border-dashed border-amber-400/30 hidden sm:block"
              />

              {/* Floating Portrait Frame */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.03 }}
                className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-1.5 bg-gradient-to-br from-emerald-400 via-teal-500 to-amber-400 shadow-2xl shadow-emerald-500/25"
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-[#0c1210] border-4 border-[#060908] relative flex items-center justify-center">
                  {!imgError ? (
                    <img
                      src="./profile.jpg"
                      alt="Neeraj Kumar D"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    /* Clean Fallback if profile.jpg isn't placed in public/ yet */
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-emerald-950/60 to-amber-950/40 text-center p-6">
                      <span className="text-5xl font-extrabold bg-gradient-to-r from-emerald-300 to-amber-300 bg-clip-text text-transparent">
                        NK
                      </span>
                      <span className="text-xs text-slate-400 mt-2 font-mono">
                        Add public/profile.jpg
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Floating Badge 1: Python & Django */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute -left-2 sm:-left-6 top-6 px-3.5 py-2 rounded-2xl bg-[#0c1210]/90 backdrop-blur-xl border border-emerald-400/30 shadow-xl flex items-center gap-2"
              >
                <Code className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-semibold text-white">Python & Django</span>
              </motion.div>

              {/* Floating Badge 2: AWS Certified */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute -right-2 sm:-right-6 bottom-8 px-3.5 py-2 rounded-2xl bg-[#0c1210]/90 backdrop-blur-xl border border-amber-400/30 shadow-xl flex items-center gap-2"
              >
                <Cloud className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-semibold text-white">AWS Certified</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Animated Quick Stats Strip */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {HERO_STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={scaleCardVariant}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-[#0c110f]/80 backdrop-blur-xl border border-white/10 hover:border-emerald-400/40 p-5 text-center transition-colors"
            >
              <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-emerald-300 to-amber-300 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ==========================================
// ABOUT SECTION
// ==========================================

function AboutSection() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ y: -4 }}
          className="rounded-3xl bg-[#0d1210]/85 backdrop-blur-xl border border-white/10 hover:border-emerald-500/35 p-8 sm:p-12 shadow-2xl transition-colors text-center"
        >
          <SectionHeading title="About Me" />
          <div className="space-y-5 text-slate-300 text-base sm:text-lg leading-relaxed">
            <p>
              I’m <strong className="text-white">Neeraj Kumar D</strong>, an entry-level
              Software Engineer (MCA graduate from{' '}
              <strong className="text-emerald-300">Bangalore University</strong>) and{' '}
              <strong className="text-amber-300">
                AWS Certified Cloud Practitioner (CLF-C02)
              </strong>{' '}
              trained in full-stack development with Python, JavaScript, React.js, Django
              REST APIs, and SQL databases.
            </p>
            <p>
              Skilled across the complete Software Development Life Cycle (SDLC)—from
              designing and coding to functional testing, debugging, and deploying
              scalable web applications using Git, GitHub, Agile workflows, and AI-assisted
              development tools.
            </p>
            <p>
              Beyond coding, I value discipline, leadership, and teamwork—traits I honed
              while serving as a coordinator for university tech events like{' '}
              <strong className="text-emerald-300">Techizen-2K24</strong>. I enjoy
              collaborating with teams to solve real-world problems and continuously
              expanding my engineering craft.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ==========================================
// SKILLS SECTION
// ==========================================

function SkillsSection() {
  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Technical Arsenal" />

        {/* High Level Pillars */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {TECHNICAL_ARSENAL.map((skill) => {
            const IconComp = skill.icon;
            return (
              <motion.div
                key={skill.title}
                variants={scaleCardVariant}
                whileHover={{ y: -6, scale: 1.02 }}
                className="rounded-2xl bg-[#0d1210]/85 backdrop-blur-xl border border-white/10 hover:border-emerald-400/40 p-7 shadow-xl transition-colors"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-white/[0.04] border border-white/10"
                  style={{ color: skill.color }}
                >
                  <IconComp className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{skill.title}</h3>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  {skill.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Detailed Core Competencies */}
        <motion.h3
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-2xl sm:text-3xl font-bold text-center text-white mb-8"
        >
          Core Competencies
        </motion.h3>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {CORE_COMPETENCIES.map((group) => (
            <motion.div
              key={group.category}
              variants={scaleCardVariant}
              whileHover={{ y: -5 }}
              className="rounded-2xl bg-[#0d1210]/85 backdrop-blur-xl border border-white/10 hover:border-emerald-400/40 p-6 shadow-xl transition-colors"
            >
              <h4 className="text-emerald-400 font-semibold text-base sm:text-lg mb-4">
                {group.category}
              </h4>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <motion.span
                      key={item.name}
                      whileHover={{ scale: 1.08, y: -2 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono cursor-default"
                    >
                      {item.type === 'img' ? (
                        <img
                          src={item.src}
                          alt={item.name}
                          className={`w-4 h-4 object-contain ${
                            item.invert ? 'invert brightness-200' : ''
                          }`}
                        />
                      ) : (
                        <IconComp className="w-3.5 h-3.5" />
                      )}
                      {item.name}
                    </motion.span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ==========================================
// EXPERIENCE & TRAINING SECTION (New)
// ==========================================

function ExperienceSection() {
  return (
    <section id="experience" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Training & Experience"
          subtitle="Hands-on engineering experience building and shipping full-stack applications."
        />

        <div className="relative pl-6 sm:pl-10 border-l-2 border-emerald-500/30 space-y-8">
          {EXPERIENCE.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="relative"
            >
              {/* Animated Timeline Node */}
              <span className="absolute -left-[33px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-emerald-400 ring-4 ring-emerald-500/20 shadow-[0_0_15px_#10b981]" />

              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-3xl bg-[#0d1210]/85 backdrop-blur-xl border border-white/10 hover:border-emerald-400/45 p-6 sm:p-8 shadow-2xl transition-colors"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                      <Briefcase className="w-5 h-5 text-emerald-400 shrink-0" />
                      {exp.role}
                    </h3>
                    <p className="text-amber-300 font-medium mt-1">{exp.organization}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs sm:text-sm font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-3 text-slate-300 text-sm sm:text-base mb-6">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300 text-xs font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==========================================
// PROJECTS SECTION (With Animated Filters)
// ==========================================

function ProjectsSection({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = PROJECTS.filter((project) =>
    project.filterKeys.includes(activeFilter)
  );

  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Featured Projects"
          subtitle="Filter by domain or click any card to inspect architecture, features, and engineering challenges."
        />

        {/* Animated Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 shadow-md shadow-emerald-500/30 -z-10"
                  />
                )}
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -8 }}
                onClick={() => onSelectProject(project)}
                className="group cursor-pointer rounded-3xl bg-[#0b100e]/90 backdrop-blur-xl border border-emerald-500/20 hover:border-emerald-400/60 p-8 text-center flex flex-col items-center shadow-2xl hover:shadow-emerald-500/15 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />

                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                    {project.category}
                  </span>
                  <span className="text-slate-600">•</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-semibold">
                    {project.highlight}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">
                  {project.title}
                </h3>

                <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6 max-w-md">
                  {project.desc}
                </p>

                <div className="flex flex-wrap justify-center gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/25 text-emerald-300 text-xs font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-white/[0.06] border border-white/15 hover:bg-emerald-500/20 hover:border-emerald-400 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 transition-colors"
                  >
                    Details
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

// ==========================================
// EDUCATION SECTION
// ==========================================

function EducationSection() {
  return (
    <section id="education" className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Education" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {EDUCATION.map((edu) => (
            <motion.div
              key={edu.degree}
              variants={scaleCardVariant}
              whileHover={{ y: -5 }}
              className="rounded-2xl bg-[#0d1210]/85 backdrop-blur-xl border border-white/10 hover:border-emerald-400/40 p-6 sm:p-7 shadow-xl transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                  <GraduationCap className="w-4 h-4" />
                  {edu.period}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white/10 text-slate-200 text-xs font-medium">
                  {edu.badge}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-1.5">
                {edu.degree}
              </h3>
              <p className="text-slate-400 text-sm sm:text-base">{edu.institution}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ==========================================
// CERTIFICATIONS SECTION
// ==========================================

function CertificationsSection() {
  return (
    <section id="certifications" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Certifications" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {CERTIFICATIONS.map((cert) => (
            <motion.div
              key={cert.title}
              variants={scaleCardVariant}
              whileHover={{ y: -6 }}
              className="rounded-2xl bg-[#0d1210]/85 backdrop-blur-xl border border-white/10 hover:border-emerald-400/40 p-6 shadow-xl flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <Award className="w-8 h-8" style={{ color: cert.color }} />
                  <Sparkles className="w-4 h-4 text-slate-600" />
                </div>
                <h3 className="text-lg font-bold text-white mb-1.5">{cert.title}</h3>
                <p className="text-slate-400 text-sm">{cert.issuer}</p>
              </div>

              <div className="mt-5">
                <motion.a
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-200 bg-white/[0.04] border border-white/10 hover:border-emerald-400/50 hover:text-emerald-300 transition-colors"
                >
                  View Credential
                  <ExternalLink className="w-3.5 h-3.5" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ==========================================
// CONTACT SECTION
// ==========================================

function ContactSection() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, field) => {
    try {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
      }
    } catch {
      // Ignore if clipboard API is restricted
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Get In Touch" />

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-3xl bg-[#0b100e]/90 backdrop-blur-xl border border-white/10 p-8 sm:p-14 text-center shadow-2xl"
        >
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">Let's Talk</h3>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-10">
            I'm actively looking for entry-level Software Engineer and Python/React Full
            Stack roles. Feel free to reach out if you have an opportunity or want to
            connect!
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-5">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleCopy('neerajkumard887@gmail.com', 'email')}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/[0.06] border border-white/10 hover:border-emerald-400/50 hover:bg-emerald-500/10 text-white text-sm sm:text-base transition-colors"
              title="Click to copy email"
            >
              <Mail className="w-4 h-4 text-emerald-400" />
              <span>neerajkumard887@gmail.com</span>
              {copiedField === 'email' ? (
                <Check className="w-4 h-4 text-amber-400" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-400" />
              )}
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleCopy('+91 74834 52285', 'phone')}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/[0.06] border border-white/10 hover:border-emerald-400/50 hover:bg-emerald-500/10 text-white text-sm sm:text-base transition-colors"
              title="Click to copy phone number"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>+91 74834 52285</span>
              {copiedField === 'phone' ? (
                <Check className="w-4 h-4 text-amber-400" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-400" />
              )}
            </motion.button>
          </div>

          <div className="mb-9">
            <span className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/[0.06] border border-white/10 text-white text-sm sm:text-base">
              <MapPin className="w-4 h-4 text-amber-400" />
              Bengaluru, Karnataka, India
            </span>
          </div>

          <div className="flex justify-center gap-6 mb-10">
            <motion.a
              href="https://www.linkedin.com/in/neerajkumard887"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.15 }}
              className="text-slate-400 hover:text-emerald-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-7 h-7" />
            </motion.a>
            <motion.a
              href="https://github.com/neeraj794"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.15 }}
              className="text-slate-400 hover:text-emerald-400 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-7 h-7" />
            </motion.a>
          </div>

          <motion.a
            href="mailto:neerajkumard887@gmail.com?subject=Portfolio%20Enquiry"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2.5 px-10 py-4 rounded-full font-semibold text-base sm:text-lg text-white bg-gradient-to-r from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-shadow"
          >
            <Send className="w-5 h-5" />
            Mail Me
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

// ==========================================
// PROJECT CASE STUDY MODAL
// ==========================================

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 24 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#0c1311] border border-emerald-500/25 shadow-2xl"
      >
        <div className="sticky top-0 z-10 bg-[#0c1311]/95 backdrop-blur-md px-6 sm:px-8 py-5 border-b border-white/10 flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
              {project.category} • {project.highlight}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-slate-300 leading-relaxed text-base">{project.desc}</p>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono"
              >
                {tag}
              </span>
            ))}
          </div>

          <div>
            <h4 className="flex items-center gap-2 text-white font-semibold text-lg mb-3">
              <Layers className="w-5 h-5 text-emerald-400" />
              Key Highlights & Architecture
            </h4>
            <ul className="space-y-2.5 text-slate-300 text-sm sm:text-base">
              {project.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-emerald-400 font-bold mt-0.5">▹</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="flex items-center gap-2 text-white font-semibold text-lg mb-3">
              <Zap className="w-5 h-5 text-amber-400" />
              Challenges & Solutions
            </h4>
            <div className="bg-amber-500/10 border-l-4 border-amber-400 p-4 rounded-r-xl">
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                {project.challenges}
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap justify-end gap-3">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-amber-300 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Live Site
              </a>
            )}
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-emerald-500 to-teal-600 shadow-md shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-shadow"
            >
              <Github className="w-4 h-4" />
              View Repository
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 text-center bg-[#070b09]/80 backdrop-blur-md">
      <p className="text-slate-400 text-sm">
        &copy; {new Date().getFullYear()} Neeraj Kumar D. All rights reserved.
      </p>
    </footer>
  );
}

// ==========================================
// ROOT APP COMPONENT
// ==========================================

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="min-h-screen text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 scroll-smooth">
      <BackgroundEffects />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      <Footer />

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}