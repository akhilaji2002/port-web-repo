import { Project, Skill, Testimonial, Experience } from './types';

export const USER_INFO = {
  name: 'Akhil Aji',
  title: 'Tech Architect & Digital Creator',
  roles: ['Java Developer', 'UI/UX Designer', 'AI Video Maker'],
  tagline: 'Connecting reliable backend technology with sharp design and superior video production.',
  aboutBrief: 'I am a Java Full-Stack Developer with a Master of Computer Applications (MCA) degree and a strong technical foundation in both backend and frontend development.  My expertise includes Java Spring Boot, Hibernate, HTML5, CSS3, and JavaScript, and is skilled in database management with MySQL and SQL, also brings proficiency in UI/UX design tools such as Canva, Figma, and Adobe Photoshop.',
  email: 'akhilaji9422@gmail.com',
  phone: '8590848467',
  whatsapp: 'https://wa.me/918590848467',
  instagram: 'https://www.instagram.com/_akhil.aji_?igsh=bDU5aWg0NmJmYXZq',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  youtube: 'https://www.youtube.com/@BlackScreen-Admin',
  resumeUrl: '/Resume/Resume.Akhil Aji.pdf',
  location: 'Idukki, Kerala',
  availability: 'Available for core contracts & visionary collaborations'
};

export const DEVELOPMENT_EXPERIENCE: Experience[] = [
  {
    id: 'exp-1',
    role: 'Java Fullstack Developer',
    company: 'Telious Technologies',
    period: '2025 - Present',
    description: 'Developed backend services using Java with JSF for the frontend, handling business logic and user interface integration.',
    highlights: [
      'Used Java and JSF to develop full-stack web applications and manage database interactions.',
      'Worked in a project called APTHRS:it is an integrated HR and workforce management platform that automates the employee lifecycle using real-time digital workflows and centralized data to ensure compliance, data integrity, and actionable insights for strategic resource management.'
     
    ],
    type: 'dev'
  },
  {
    id: 'exp-2',
    role: 'UI/UX Designer',
    company: '',
    period: '',
    description: 'Designed user interfaces and user experiences using Figma for web applications.',
    highlights: [
      'Created UI/UX designs and interactive prototypes in Figma to improve usability and visual flow.'
      
    ],
    type: 'design'
  },
  {
    id: 'exp-3',
    role: 'AI Video Creator',
    company: '',
    period: '',
    description: 'Created videos using AI video creation tools and published them on YouTube.',
    highlights: [
      'Developed AI-powered video content for digital platforms, including editing, scripting, and uploading to YouTube.'
    ],
    type: 'video'
  }
];

export const SKILLS_DATA: Skill[] = [
  // Technical Expertise
  {
    name: 'Spring Boot',
    level: 92,
    category: 'Technical Expertise',
    iconName: 'Cpu',
    color: 'text-emerald-400 border-emerald-500/20 bg-emerald-950/20',
    details: ['REST APIs', 'Spring MVC', 'Dependency Injection', 'Hibernate']
  },
  {
    name: 'HTML',
    level: 95,
    category: 'Technical Expertise',
    iconName: 'Code2',
    color: 'text-orange-400 border-orange-500/20 bg-orange-950/20',
    details: ['HTML5 Semantics', 'SEO Best Practices', 'A11y Structures']
  },
  {
    name: 'CSS',
    level: 93,
    category: 'Technical Expertise',
    iconName: 'Palette',
    color: 'text-blue-400 border-blue-500/20 bg-blue-950/20',
    details: ['Tailwind CSS', 'Responsive Layouts', 'CSS Grid & Flexbox']
  },
  {
    name: 'JavaScript',
    level: 92,
    category: 'Technical Expertise',
    iconName: 'Braces',
    color: 'text-yellow-400 border-yellow-500/20 bg-yellow-950/20',
    details: ['ES6+ Syntaxes', 'Asynchronous Promises', 'DOM API Controls']
  },
  {
    name: 'JSF',
    level: 85,
    category: 'Technical Expertise',
    iconName: 'Atom',
    color: 'text-red-400 border-red-500/20 bg-red-950/20',
    details: ['Facelets Components', 'Managed Beans Systems', 'Component Lifecycle']
  },
  {
    name: 'Eclipse IDE',
    level: 90,
    category: 'Technical Expertise',
    iconName: 'Compass',
    color: 'text-indigo-400 border-indigo-500/20 bg-indigo-950/20',
    details: ['Java Development', 'Plugin Installation', 'Workspace Managers']
  },
  {
    name: 'VS Code',
    level: 94,
    category: 'Technical Expertise',
    iconName: 'Terminal',
    color: 'text-sky-400 border-sky-500/20 bg-sky-950/20',
    details: ['Frontend Workflows', 'Debugger Settings', 'Extension Systems']
  },

  // Creative & Design Tools
  {
    name: 'Canva',
    level: 93,
    category: 'Creative & Design Tools',
    iconName: 'Image',
    color: 'text-teal-400 border-teal-500/20 bg-teal-950/20',
    details: ['Social Media Layouts', 'Branding Kits', 'Presentation Decks']
  },
  {
    name: 'Figma',
    level: 95,
    category: 'Creative & Design Tools',
    iconName: 'Figma',
    color: 'text-pink-400 border-pink-500/20 bg-pink-950/20',
    details: ['Auto-Layout Systems', 'Component Prototyping', 'UI Variables & Styles']
  },
  {
    name: 'Adobe Photoshop',
    level: 88,
    category: 'Creative & Design Tools',
    iconName: 'Brush',
    color: 'text-blue-500 border-blue-600/20 bg-blue-950/20',
    details: ['Image Manipulation', 'Layer Compositing', 'Graphic Assets']
  },
  {
    name: 'Picsart',
    level: 86,
    category: 'Creative & Design Tools',
    iconName: 'Sparkles',
    color: 'text-purple-400 border-purple-500/20 bg-purple-950/20',
    details: ['Quick Visual Edits', 'Mobile Filters & FX', 'Creative Overlays']
  },
  {
    name: 'Filmora',
    level: 89,
    category: 'AI Video Tools',
    iconName: 'FolderHeart',
    color: 'text-rose-400 border-rose-500/20 bg-rose-950/20',
    details: ['Creative Editing', 'Color Correction', 'Transitions & Templates']
  },

  // AI Video Tools
  {
    name: 'InVideo AI',
    level: 92,
    category: 'AI Video Tools',
    iconName: 'Clapperboard',
    color: 'text-amber-400 border-amber-500/20 bg-amber-950/20',
    details: ['Script-to-Video', 'Voiceover Customization', 'AI Prompts Engine']
  },
  {
    name: 'Leonardo AI',
    level: 94,
    category: 'AI Video Tools',
    iconName: 'BrainCircuit',
    color: 'text-orange-500 border-orange-600/20 bg-orange-950/20',
    details: ['Model Fine-Tuning', 'Context Generation', 'Visual Stylizations']
  },
  {
    name: 'HeyGen',
    level: 90,
    category: 'AI Video Tools',
    iconName: 'UserCheck',
    color: 'text-green-400 border-green-500/20 bg-green-950/20',
    details: ['Photorealistic Avatars', 'Lip-Syncing Engine', 'Multi-Language Voices']
  },
  {
    name: 'Runway AI',
    level: 95,
    category: 'AI Video Tools',
    iconName: 'Wind',
    color: 'text-fuchsia-400 border-fuchsia-500/20 bg-fuchsia-950/20',
    details: ['Gen-2 & Gen-3 Diffusion', 'Motion Brush Controls', 'Style Inpainting Labs']
  },

  // Video Editing Software
  {
    name: 'CapCut',
    level: 96,
    category: 'Video Editing Software',
    iconName: 'Scissors',
    color: 'text-cyan-400 border-cyan-500/20 bg-cyan-950/20',
    details: ['Keyframe Transitions', 'Short-form Timing Maps', 'Dynamic Caption Styles']
  },
  {
    name: 'KineMaster',
    level: 88,
    category: 'Video Editing Software',
    iconName: 'Workflow',
    color: 'text-orange-405 border-orange-500/20 bg-orange-950/20',
    details: ['Multi-layer Timelines', 'Chroma Key Composites', 'Audio Enveloping']
  },
  {
    name: 'PowerDirector',
    level: 87,
    category: 'Video Editing Software',
    iconName: 'Zap',
    color: 'text-blue-400 border-blue-500/20 bg-blue-950/20',
    details: ['Linear Desktop Editing', 'Speed Ramps', 'Motion Object Tracking']
  },
  {
    name: 'InShot',
    level: 91,
    category: 'Video Editing Software',
    iconName: 'Crop',
    color: 'text-red-500 border-red-600/20 bg-red-950/20',
    details: ['Aspect Ratio Controls', 'Mobile Media Stitching', 'Seamless Transitions']
  },

  // Social Media & Analytics
  {
    name: 'YouTube Studio',
    level: 95,
    category: 'Social Media & Analytics',
    iconName: 'Youtube',
    color: 'text-red-600 border-red-700/20 bg-red-950/20',
    details: ['Audience Retention', 'Impression CTR Tactics', 'Niche Keyword Analytics']
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proj-1',
    title: 'Voice Controlled Home Automation System using NLP & IoT',
    subtitle: 'NLP & IoT Integration // Android & Java',
    description: 'Voice-controlled home automation using NLP and IoT integrates natural language processing to interpret voice commands, enabling users to effortlessly manage home devices. This application enhances convenience and accessibility by connecting smart devices through the Internet of Things, creating a seamless and intuitive home automation experience.',
    category: 'java',
    tech: ['Android', 'Java', 'MySQL', 'NLP', 'IoT'],
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
    githubUrl: 'https://github.com',
    demoUrl: '#',
    highlights: [
      'Integrates custom Natural Language Processing to decode natural speech patterns into programmatic device signals.',
      'Connects various smart hardware systems over secure local IoT protocols for seamless, millisecond responsiveness.',
      'Engineered an elegant, native mobile app interface with real-time feedback elements.'
    ],
    year: '2024'
  },
  {
    id: 'proj-2',
    title: 'Hospital Management System',
    subtitle: 'Enterprise Backend & Patient Database',
    description: 'Created a user-friendly interface and robust backend using Java, streamlining workflows for hospital staff. Implemented MySQL and JDBC for managing patient records, staff information, and medical inventory. The project utilized Spring and Hibernate frameworks to facilitate efficient data handling and application management. Developed with version control via Git and thoroughly validated using JUnit tests.',
    category: 'java',
    tech: ['Java', 'SQL', 'Spring', 'Hibernate', 'JUnit', 'Git', 'JDBC', 'MySQL'],
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
    githubUrl: 'https://github.com',
    highlights: [
      'Streamlined hospital workflows by designing a robust Hibernate session backend for quick patient status check-ins.',
      'Designed transactional schemas in MySQL with index fine-tuning to safeguard confidential electronic health records.',
      'Utilized JUnit for test suites to prevent unit failures and verify continuous integration builds.'
    ],
    year: '2024'
  },
  {
    id: 'proj-3',
    title: 'APTHRS',
    subtitle: 'Integrated HR & Workforce Management',
    description: 'APTHRS is an integrated HR and workforce management solution that leverages real-time digital workflows and centralized data architecture to automate the employee lifecycle. By replacing manual administrative tasks with scalable business logic, the system ensures high data integrity, labor compliance, and actionable business intelligence, allowing organizations to optimize productivity through precise time-tracking and strategic resource management.',
    category: 'java',
    tech: ['Java', 'SQL', 'Centralized Architecture', 'Time-Tracking', 'Workflows'],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    demoUrl: '#',
    highlights: [
      'Constructed modular digital pipelines to automate HR requests and personnel profile management.',
      'Employs advanced time-tracking formulas to support local labor security compliance rules automatically.',
      'Renders pristine and highly structured intelligence dashboards for strategic planning.'
    ],
    year: '2025 - 2026'
  },
  {
    id: 'proj-4',
    title: 'Musify',
    subtitle: 'Spotify-Inspired Music App User Interface',
    description: 'A high-fidelity modern music player interface designed to deliver an immersive streaming experience. Beautifully structured using glassmorphic UI elements, the interface prioritizes seamless navigation and intuitive audio controls key to mobile audio layouts.',
    category: 'uiux',
    tech: ['Figma', 'UI/UX Design', 'Canva', 'Adobe Photoshop', 'Prototyping'],
    image: 'src/assets/images/Musify.jpeg',
    demoUrl: '#',
    highlights: [
      'Personalized Home Feed & Music Discovery: Features curated playlists, "Daily Mixes", genre shortcuts, and trending recommendations.',
      'Interactive Media Controller: Floating glassmorphic player card with gestures, seek slider, shuffle/repeat triggers, and album art scale effects.',
      'Direct Search & Filtering: Real-time search auto-completion with category discovery tiles and instant track/artist filtering.',
      'Dynamic Lyrics Synchronization: Karaoke-style smooth flowing text block linked to temporal seek timing.',
      'Social & Sharing Portal: Collaborative playlist creation, group listening sessions, and responsive visual story-sharing assets.'
    ],
    year: '2024'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Dr. Evelyn Thorne',
    role: 'VP of Engineering',
    company: 'NovaCore Systems',
    quote: "Akhil has a truly rare blend of deep technical core and high-fidelity aesthetic vision. He took our legacy threadpool managers, streamlined them for high throughput, and then completely redesigned the telemetry dashboard so that it is an absolute joy to use. He is a premier, multi-talented force for any modern engineering team.",
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Marcus Cole',
    role: 'Creative Director',
    company: 'Nexus Media',
    quote: "As an AI Video director, Akhil pushed the boundaries of what is possible. He mastered prompt temporal consistency and combined cinematic sound engineering with visual layers in a way that feels completely ahead of its time. He has that design visual rhythm that is extraordinarily rare in tech builders.",
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Sarah Chen',
    role: 'Lead UI Architect',
    company: 'Aether Digital',
    quote: "Akhil's design thinking is pristine. He doesn't just sketch layouts; he understands the actual code-bound parameters. His Figma variables map directly to React styles, which slashed our transition overhead by nearly 50%. A phenomenal hybrid developer.",
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    rating: 5
  }
];
