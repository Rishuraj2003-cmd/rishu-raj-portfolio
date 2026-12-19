export const profile = {
  name: 'Rishu Raj',
  role: 'MERN Stack Developer',
  level: 'Entry Level',
  location: 'Bihar, India',
  contactLocation: 'Dighwara, India',
  status: 'Open to Opportunities',
  tagline: 'Building scalable web applications.',
  email: 'rr907194@gmail.com',
  phone: '+91 7546857119',
  typedRoles: [
    'MERN Stack Developer',
    'Full-Stack JavaScript Engineer',
    'Problem Solver & Continuous Learner',
  ],
  about: [
    "I'm Rishu Raj, an entry-level MERN Stack Developer passionate about building modern, scalable and user-friendly web applications.",
    'I have hands-on experience developing full-stack applications, implementing authentication, CRUD operations, database management and responsive interfaces.',
    'I enjoy solving problems, learning new technologies and transforming ideas into functional digital products.',
    'Currently looking for an opportunity to start my professional journey in software development.',
  ],
  stats: [
    { value: '2', label: 'Featured projects' },
    { value: '5+', label: 'Events organized' },
    { value: '8.17', label: 'B.Tech CGPA' },
    { value: '2026', label: 'Graduating year' },
  ],
}

export const links = {
  github: 'https://github.com/Rishuraj2003-cmd',
  linkedin: 'https://www.linkedin.com/in/rishu-raj-86309b223/',
  resume: '/resume.pdf',
}

export const counters = {
  baseUrl: 'https://countapi.mileshilliard.com/api/v1',
  visitsKey: 'rishuraj2003-cmd-portfolio-visits',
  downloadsKey: 'rishuraj2003-cmd-portfolio-resume-downloads',
}

export const navItems = [
  { label: '~/home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
]

export const socials = [
  { label: 'GitHub', icon: 'github', href: links.github },
  { label: 'LinkedIn', icon: 'linkedin', href: links.linkedin },
  { label: 'Email', icon: 'mail', href: `mailto:${profile.email}` },
  { label: 'Phone', icon: 'phone', href: `tel:${profile.phone.replace(/\s/g, '')}` },
]

export const terminalData = {
  intro: [
    { command: 'whoami', output: [profile.name] },
    { command: 'role', output: [`${profile.role} | ${profile.level}`] },
    { command: 'location', output: [profile.location] },
    { command: 'status', output: [profile.status] },
    { command: 'echo "Building scalable web applications."', output: ['Building scalable web applications.'] },
  ],
  responses: {
    help: [
      'Available commands:',
      '  help        Show this command list',
      '  about       A short introduction',
      '  skills      Technical stack and concepts',
      '  projects    Featured work',
      '  experience  Work experience timeline',
      '  education   Academic background',
      '  contact     Ways to reach me',
      '  resume      Download the resume PDF',
      '  clear       Clear the terminal',
      'Tip: use the up/down arrow keys for command history.',
    ],
    about: profile.about,
    skills: [
      'Languages:   C, Java, C++, SQL',
      'Frontend:    HTML5, CSS3, JavaScript, React.js, Tailwind CSS',
      'Backend:     Node.js, Express.js, REST APIs',
      'Database:    MongoDB, SQL',
      'Tools:       Git, GitHub, VS Code, Eclipse, Postman',
      'Testing:     Functional, Regression, UAT, API Testing, Jira, Agile',
      'Concepts:    OOPs, DBMS, OS, Computer Networks, IoT, Cyber Security',
    ],
    projects: [
      '01 GovLedger - Government Fund Tracker (group project)',
      '   Blockchain-based fund tracking for public transparency.',
      '   Stack: React.js, Tailwind CSS, Blockchain',
      '02 Findit - Lost & Found Platform (individual project)',
      '   Auth, search, filtering, comments, chat and report management.',
      '   Stack: MongoDB, Express.js, React.js, Node.js, Tailwind CSS',
    ],
    experience: [
      'MERN Stack Developer Intern - Shree Royale Devine',
      'Hybrid - Patna | December 2025 - January 2026',
      'Built a real estate web app and CRM with authentication, CRUD and search.',
      'Automated communication with WhatsApp API and email services.',
    ],
    education: [
      'B.Tech - Computer Science and Engineering (IoT)',
      'Government Engineering College, Gopalganj, Bihar | 2022 - 2026 | CGPA: 8.17',
      'Class XII - Science (CBSE), Satyam International, Patna | 2019 - 2020',
      'Class X - CBSE, Shakti Shanti Academy, Ami, Saran | 2017 - 2018',
    ],
    contact: [
      { text: `Email: ${profile.email}`, href: `mailto:${profile.email}` },
      { text: `Phone: ${profile.phone}`, href: `tel:${profile.phone.replace(/\s/g, '')}` },
      { text: `Location: ${profile.contactLocation}`, href: '' },
      { text: `GitHub: ${links.github}`, href: links.github },
      { text: `LinkedIn: ${links.linkedin}`, href: links.linkedin },
    ],
    resume: [
      { text: 'Resume PDF is available in /public/resume.pdf', href: links.resume },
      { text: 'You can also use the Download Resume button below.', href: '' },
    ],
    unknown: [
      'Command not found.',
      "Type 'help' to see the available commands.",
    ],
  },
}

export const skillCategories = [
  {
    title: 'Programming Languages',
    icon: 'code',
    items: ['C', 'Java', 'C++', 'SQL'],
  },
  {
    title: 'Frontend',
    icon: 'globe',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: 'server',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    title: 'Database',
    icon: 'database',
    items: ['MongoDB', 'SQL'],
  },
  {
    title: 'Tools',
    icon: 'wrench',
    items: ['Git', 'GitHub', 'VS Code', 'Eclipse', 'Postman'],
  },
  {
    title: 'Testing',
    icon: 'shield',
    items: [
      'Functional Testing',
      'Regression Testing',
      'UAT',
      'Test Case Design',
      'Defect Life Cycle',
      'SDLC & STLC',
      'Agile',
      'Jira',
      'API Testing',
    ],
  },
  {
    title: 'Core Concepts',
    icon: 'brain',
    items: [
      'Core Java',
      'OOPs',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'IoT',
      'Cyber Security',
    ],
  },
]

export const experience = [
  {
    role: 'MERN Stack Developer Intern',
    company: 'Shree Royale Devine',
    location: 'Hybrid – Patna',
    duration: 'December 2025 – January 2026',
    description:
      'Built a scalable real estate web application and CRM system, with a focus on secure access, fast search and automated communication.',
    responsibilities: [
      'Developed a scalable real estate web application and CRM system using the MERN stack.',
      'Implemented secure authentication and CRUD operations.',
      'Developed search functionality.',
      'Automated communication workflows using WhatsApp API and email services.',
    ],
    technologies: ['MongoDB', 'Node.js', 'Express.js', 'React.js', 'Tailwind CSS'],
  },
]

export const projects = [
  {
    id: 'govledger',
    number: '01',
    title: 'GovLedger',
    category: 'Government Fund Tracker',
    type: 'Group Project',
    description:
      'A blockchain-based government fund tracking platform designed to improve transparency and integrity in fund management.',
    features: [
      'Public government funding visibility.',
      'Blockchain-based fund tracking.',
      'Frontend interface for accessing funding information.',
    ],
    technologies: ['React.js', 'Tailwind CSS', 'Blockchain'],
    githubUrl: 'https://github.com/Rishuraj2003-cmd/govLedger',
    liveUrl: 'https://govledger.netlify.app/auth',
  },
  {
    id: 'findit',
    number: '02',
    title: 'Findit',
    category: 'Lost & Found Platform',
    type: 'Individual Project',
    description:
      'A full-stack web application that helps users report and discover lost and found items.',
    features: [
      'User authentication and sign-in / sign-out.',
      'Search and filtering.',
      'Comments and chatting.',
      'Lost and found item reporting.',
      'Report management (Create, Edit and Delete).',
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Rishuraj2003-cmd/lostfound_starter',
    liveUrl: 'https://findit-ivory.vercel.app/',
  },
]

export const education = [
  {
    degree: 'B.Tech – Computer Science and Engineering (IoT)',
    school: 'Government Engineering College, Gopalganj, Bihar',
    period: '2022 – 2026',
    detail: 'CGPA: 8.17',
    highlight: true,
  },
  {
    degree: 'Class XII – Science (CBSE)',
    school: 'Satyam International, Patna, Bihar',
    period: '2019 – 2020',
    detail: '',
    highlight: false,
  },
  {
    degree: 'Class X – CBSE',
    school: 'Shakti Shanti Academy, Ami, Saran, Bihar',
    period: '2017 – 2018',
    detail: '',
    highlight: false,
  },
]

export const achievements = [
  {
    icon: 'trophy',
    title: 'Founder & Leader',
    description: 'Founded and led the college coding club.',
  },
  {
    icon: 'calendar',
    title: '5+ Events Organized',
    description: 'Organized coding events and hackathons for students.',
  },
  {
    icon: 'medal',
    title: 'Hackathon Runner-up',
    description:
      'Inter-College Hackathon "Eco Tech Recycle" at L.N.J.P.I.T., Chapra.',
  },
  {
    icon: 'award',
    title: 'Placement Selection',
    description:
      'Selected through college placement at QSpiders Noida and received Manual Testing training.',
  },
]
