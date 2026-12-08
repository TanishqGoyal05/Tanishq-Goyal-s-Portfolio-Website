export const profile = {
  name: 'Tanishq Goyal',
  monogram: 'TG',
  roleHeadline: 'Software Engineer, AI & RAG Builder, and Web3 Explorer',
  subtitle: 'CSE Undergrad at VIT Chennai · Full-Stack · Generative AI · Blockchain',
  heroDescription:
    'Second-year B.Tech Computer Science & Engineering student building scalable web applications, Retrieval-Augmented Generation (RAG) assistants, quantitative forecasting dashboards, and decentralized applications.',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'tanishq23goyal@gmail.com',
  location: 'Chennai, India',
  formEndpoint:
    import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/xlgojagk',
  avatar: '/images/profile.jpg',
  resume: {
    viewUrl: '/resume/Tanishq_Resume_latest.pdf',
    downloadUrl: '/resume/Tanishq_Resume_latest.pdf',
    fileName: 'Tanishq_Goyal_Resume.pdf',
    label: 'Tanishq_Resume_latest.pdf',
  },
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/TanishqGoyal05',
      handle: 'github.com/TanishqGoyal05',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/tanishq-23-goyal/',
      handle: 'linkedin.com/in/tanishq-23-goyal',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/tanishq_goyal_05/',
      handle: '@tanishq_goyal_05',
    },
  ],
  about: {
    paragraphs: [
      "I'm a second-year Computer Science and Engineering student at VIT Chennai, driven by curiosity about how complex systems work end-to-end—from full-stack web apps and smart contracts to Retrieval-Augmented Generation (RAG) pipelines and EEG neuroinformatics research.",
      'I enjoy turning ambiguous problems into shipped products: whether that means building a 24-hour hackathon app, deploying cloud-hosted Streamlit AI and financial forecasting tools, or researching channel reduction in EEG emotion recognition.',
      "When I'm not shipping code, you'll find me exploring engineering blogs, watching sci-fi films, practicing shooting sports, experimenting with new developer tools, and following trends across Generative AI, FinTech, and decentralized systems.",

    ],
    areasOfInterest: [
      'Full Stack Development',
      'Generative AI & RAG Systems',
      'FinTech & Forecasting',
      'Data Science & Neuroinformatics',
      'Blockchain & Web3',
    ],
  },
  education: [
    {
      degree: 'Bachelor of Technology in Computer Science & Engineering',
      institution: 'Vellore Institute of Technology (VIT), Chennai',
      duration: '2024 – Expected May 2028',
      score: 'CGPA: 8.37 / 10.0',
      coursework: [
        'Data Structures & Algorithms',
        'Database Management Systems',
        'Object-Oriented Programming',
        'Operating Systems',
        'Computer Networks',
        'Web Development',
        'Blockchain Technology',
      ],
    },
    {
      degree: 'Senior Secondary (Class 12th, CBSE)',
      institution: 'Krishna Vatika School',
      duration: '2023',
      score: '84.4%',
      coursework: [],
    },
    {
      degree: 'Secondary (Class 10th, CBSE)',
      institution: "St. Xavier's School",
      duration: '2021',
      score: '95.2% · Top 50 Students in District',
      coursework: [],
    },
  ],
  currentlyDoing: [
    {
      title: 'Researching & Learning',
      description:
        'Deepening expertise in React.js, Generative AI & RAG architectures, deep learning, and EEG signal analysis.',
      icon: 'code',
    },
    {
      title: 'Building & Shipping',
      description:
        'Developing cloud-deployed AI assistants, FinTech forecasting tools, and decentralized Web3 applications.',
      icon: 'rocket',
    },
    {
      title: 'Collaborating',
      description:
        'Active in HackClub peer sessions, hackathons, and collaborative student engineering projects.',
      icon: 'users',
    },
  ],
  achievements: [
    {
      title: 'Summer Research Internship Program (SRIP 2026)',
      detail:
        'Completed research at VIT Chennai Centre for Neuroinformatics (in association with Binghamton University, SUNY) on Subject-Independent EEG Emotion Recognition.',
    },
    {
      title: 'Code Red Hackathon 2025',
      detail:
        'Built and pitched a full-stack mood-based recommendation web app in 24 hours with a 3-developer team.',
    },
    {
      title: 'Smart India Hackathon 2024',
      detail: 'Advanced to the Idea Submission Round.',
    },
    {
      title: 'Top 50 Students in District',
      detail: 'Recognized for Academic Excellence in Class 10th CBSE examinations (2021).',
    },
  ],
};
