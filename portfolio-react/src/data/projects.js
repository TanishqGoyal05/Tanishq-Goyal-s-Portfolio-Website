export const projectCategories = [
  'All',
  'AI & Data',
  'Full Stack',
  'Blockchain / Web3',
  'AR/VR & XR',
];

export const projects = [
  {
    id: 'omnidoc-ai',
    title: 'OmniDoc AI — Your PDF Assistant',
    tagline: 'Enterprise Retrieval-Augmented Generation (RAG) PDF Assistant',
    category: 'AI & Data',
    context: 'Generative AI · Cloud-Deployed Live App',
    year: '2026',
    summary:
      'An enterprise RAG assistant enabling users to upload complex PDF manuals and query them in real time with strict contextual guardrails.',
    description:
      'Architected an enterprise Retrieval-Augmented Generation (RAG) assistant enabling users to upload complex PDF manuals and query them in real time. Engineered a document processing pipeline with PyPDF2 and LangChain text splitters, converting text chunks into high-dimensional vectors via HuggingFace embeddings and indexing them in FAISS for semantic search with Google Gemini.',
    techStack: [
      'Python',
      'Streamlit',
      'LangChain',
      'FAISS',
      'HuggingFace',
      'Google Gemini',
      'PyPDF2',
    ],
    features: [
      'Real-time upload and parsing of multi-page technical PDF manuals',
      'Chunking pipeline using PyPDF2 and LangChain recursive text splitters',
      'High-dimensional vector embeddings powered by HuggingFace models',
      'Fast semantic similarity retrieval via FAISS vector index',
      'Modular retrieval chains connected to Google Gemini with contextual guardrails',
    ],
    challenges: [
      'Preserving semantic continuity across chunk boundaries in dense technical manuals',
      'Enforcing strict contextual grounding so Gemini responses stay faithful to source PDFs',
      'Optimizing embedding and vector indexing latency on cloud-hosted Streamlit',
    ],
    learnings: [
      'End-to-end RAG pipeline architecture and retrieval tuning',
      'Vector store indexing tradeoffs with FAISS and embedding selection',
      'Prompt guardrails and grounding techniques for production LLM apps',
    ],
    liveLink: 'https://my-omnidoc-ai.streamlit.app/',
    githubLink: '',
    images: ['/images/omnidoc-preview.png'],
    accent: 'indigo',
  },
  {
    id: 'commodity-forecaster',
    title: 'Global Commodity Forecaster',
    tagline: 'Industrial Procurement & Time-Series Forecasting Dashboard',
    category: 'AI & Data',
    context: 'FinTech & Data Science · Cloud-Deployed Live App',
    year: '2026',
    summary:
      'Procurement analytics dashboard integrating live Yahoo Finance streams, Holt-Winters Exponential Smoothing forecasts, and interactive candlestick charts.',
    description:
      'Architected an industrial-grade procurement dashboard integrating live Yahoo Finance data streams for real-time exchange rate monitoring and commodity technical analysis. Designed an algorithmic forecasting pipeline using Holt-Winters Exponential Smoothing to project future asset pricing trends and isolate market noise.',
    techStack: [
      'Python',
      'Streamlit',
      'Pandas',
      'Plotly',
      'Statsmodels',
      'Yahoo Finance',
    ],
    features: [
      'Live Yahoo Finance data ingestion for real-time exchange rates and commodities',
      'Holt-Winters Exponential Smoothing pipeline for trend and seasonality projection',
      'Interactive Plotly candlestick and technical analysis visualizations',
      'Robust handling of missing timestamps and dataset anomalies',
      'Cloud-deployed responsive dashboard built for procurement decision support',
    ],
    challenges: [
      'Handling irregular trading calendars, missing values, and noisy market series',
      'Tuning smoothing parameters across diverse commodity volatility profiles',
      'Keeping interactive multi-chart rendering snappy inside Streamlit',
    ],
    learnings: [
      'Time-series decomposition and exponential smoothing with Statsmodels',
      'Financial data cleaning and anomaly handling with Pandas',
      'Designing clear executive and procurement data visualizations in Plotly',
    ],
    liveLink: 'https://global-asset-forecaster.streamlit.app/',
    githubLink: '',
    images: ['/images/global-commodity-preview.png'],
    accent: 'cyan',
  },
  {
    id: 'hackathon',
    title: 'Mood Mate',
    tagline: 'Mood-Based Music, Video & Quote Recommender',
    category: 'Full Stack',
    context: 'Hackathon Project · Code Red Hackathon 2025',
    year: 'July 2025',
    summary:
      'A 24-hour hackathon web app that recommends personalized music, YouTube videos, and quotes tailored to the user’s emotional state.',
    description:
      'Built during the 24-hour Code Red Hackathon with a team of 3 developers. Mood Mate detects and maps user mood selections across 6 mood categories with 3+ curated recommendations per category, integrating Spotify and YouTube APIs alongside inspirational quotes in a clean, responsive UI.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Spotify API', 'YouTube API', 'REST APIs'],
    features: [
      '6 distinct mood categories with 3+ personalized recommendations per category',
      'Real-time Spotify music and YouTube video fetching based on mood state',
      'Curated inspirational quotes tailored to the selected mood',
      'Responsive layout designed for both desktop and mobile browsers',
      'Clean, low-friction mood selection flow built under 24-hour sprint constraints',
    ],
    challenges: [
      'Coordinating multiple external media API integrations within a 24-hour deadline',
      'Filtering and mapping content accurately to each emotional category',
      'Delivering a polished, responsive frontend while collaborating across 3 developers',
    ],
    learnings: [
      'Rapid prototyping, feature prioritization, and team collaboration under time pressure',
      'Working with third-party REST APIs (Spotify & YouTube)',
      'Designing empathetic, mood-driven UI states',
    ],
    liveLink: '',
    githubLink: 'https://github.com/TanishqGoyal05/MoodMate',
    images: ['/images/project1.jpg', '/images/project1-2.jpg'],
    accent: 'emerald',
  },
  {
    id: 'workshop',
    title: 'Star Shooter — WebVR & AR Experience',
    tagline: 'Immersive Augmented & Virtual Reality Game',
    category: 'AR/VR & XR',
    context: 'Workshop Project · YISL AR/VR Workshop',
    year: 'Feb 2026',
    summary:
      'An interactive 3D space-shooter WebVR & AR experience featuring spatial controls, marker tracking, and cross-platform rendering.',
    description:
      'Created an immersive VR gaming and AR experience during the YISL AR/VR Workshop using HTML-based WebXR frameworks. Features interactive 3D scenes, object manipulation, augmented reality marker tracking, and responsive spatial controls.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'A-Frame', 'AR.js', 'Three.js', 'WebXR'],
    features: [
      'Immersive 3D WebVR space-shooter gameplay loop with HUD and wave progression',
      'Augmented reality marker detection and tracking using AR.js',
      'Interactive 3D object manipulation and spatial gesture controls',
      'Cross-platform compatibility with mobile-first responsive rendering',
    ],
    challenges: [
      'Mastering 3D coordinate systems, camera rigs, and spatial transforms',
      'Optimizing frame rate and asset rendering for mobile browsers',
      'Handling device camera permissions and WebXR fallback interactions cleanly',
    ],
    learnings: [
      'Building spatial scenes with A-Frame, Three.js, and AR.js',
      'Understanding WebXR fundamentals and 3D interaction design',
      'Debugging real-time rendering performance on constrained devices',
    ],
    liveLink: '',
    githubLink: 'https://github.com/TanishqGoyal05/AR_VR-Project',
    images: ['/images/project2.jpg', '/images/project2-2.jpg'],
    accent: 'amber',
  },
  {
    id: 'blockchain',
    title: 'Personal Locker DApp',
    tagline: 'Decentralized Personal Storage Smart Contract Platform',
    category: 'Blockchain / Web3',
    context: 'Blockchain Challenge · GDG Club Technical Assessment',
    year: 'Aug 2025',
    summary:
      'A decentralized personal locker built with Solidity smart contracts, Hardhat, Ethers.js, MetaMask wallet auth, and IPFS storage.',
    description:
      'Developed as a technical assessment for Google Developer Groups (GDG) recruitment, building a decentralized application from scratch within a week. Implements Solidity smart contracts deployed to an Ethereum testnet with MetaMask wallet integration, event logging, and IPFS decentralized storage.',
    techStack: ['Solidity', 'Hardhat', 'Ethers.js', 'React', 'MetaMask', 'IPFS'],
    features: [
      'Custom Solidity smart contracts deployed and tested with Hardhat on Ethereum testnet',
      'MetaMask wallet connection and transaction signing via Ethers.js',
      'Decentralized personal data and file storage backed by IPFS',
      'On-chain event logging, access control, and transaction status tracking',
    ],
    challenges: [
      'Learning Solidity syntax, EVM execution, and security patterns within a 1-week sprint',
      'Implementing strict owner access control and gas-conscious storage patterns',
      'Connecting asynchronous Web3 provider state smoothly to a React UI',
    ],
    learnings: [
      'Smart contract development, testing, and deployment workflows with Hardhat',
      'Ethereum transaction lifecycle, gas optimization, and security best practices',
      'Integrating decentralized storage (IPFS) with Ethers.js and MetaMask',
    ],
    liveLink: '',
    githubLink:
      'https://github.com/TanishqGoyal05/gdg_blockchain_assignment/tree/personal-locker-assignment',
    images: ['/images/project3.jpg'],
    accent: 'violet',
  },
];
