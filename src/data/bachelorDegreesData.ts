export interface BachelorBranch {
  id: string;
  degree_type: string; // e.g. "B.Tech / B.E.", "B.Sc (Hons)", "B.Des", "B.B.A.", "B.A. / B.A. LL.B", "MBBS"
  branch_name: string; // e.g. "Computer Science & Engineering (CSE)"
  category: "Engineering & Technology" | "Design & Creative Media" | "Pure & Applied Sciences" | "Business & Management" | "Medical & Healthcare" | "Law & Humanities";
  duration_years: number;
  recommended_streams: string[]; // e.g. ["Science (PCM)", "Science (PCB)", "Commerce with Math", "Any Stream"]
  matching_interests: string[]; // Tags matching high school interest selections
  tagline: string;
  overview: string;
  why_fits_interests: string;
  core_college_subjects: string[];
  emerging_specializations: string[];
  top_career_outcomes: {
    title: string;
    avg_starting_salary: string;
    growth_outlook: "Very High" | "High" | "Stable";
  }[];
  entrance_exams: string[];
  free_youtube_foundations: {
    title: string;
    channel: string;
    duration: string;
    youtube_url: string;
    syllabus_focus: string;
  }[];
  free_starter_course: {
    title: string;
    provider: string;
    url: string;
  };
}

export interface StreamPresetInfo {
  name: string;
  badge: string;
  primaryInterests: string[];
  recommendedDegreeId: string;
  recommendedBranchId: string;
  summary: string;
}

export const STREAM_PRESETS: Record<string, StreamPresetInfo> = {
  'Science (PCM)': {
    name: 'Science (PCM)',
    badge: 'Math, Physics, Tech',
    primaryInterests: ['Coding & Software', 'Mathematics & Logic', 'Physics & Astronomy', 'Artificial Intelligence & Robotics'],
    recommendedDegreeId: 'deg_btech',
    recommendedBranchId: 'btech_cse',
    summary: 'Tailored strictly for software engineering, tech architectures, AI/ML systems, hardware, and applied physics/mathematics.'
  },
  'Science (PCB)': {
    name: 'Science (PCB)',
    badge: 'Bio, Chem, Health',
    primaryInterests: ['Biology & Medicine', 'Biotechnology & Life Sciences', 'Chemistry & Pharmacology', 'Healthcare & Clinical Diagnostics'],
    recommendedDegreeId: 'deg_mbbs',
    recommendedBranchId: 'mbbs_health',
    summary: 'Tailored strictly for clinical medicine, patient healthcare, biomedical research, pharmaceuticals, and biotechnology genomics.'
  },
  'Commerce with Math': {
    name: 'Commerce with Math',
    badge: 'Finance, Econ, Stats',
    primaryInterests: ['Business & Finance', 'Economics & Market Trends', 'Mathematics & Applied Statistics', 'Accounting, Taxation & Audit'],
    recommendedDegreeId: 'deg_bba',
    recommendedBranchId: 'bba_fintech',
    summary: 'Tailored strictly for corporate finance, FinTech, quantitative economics, investment banking, and chartered accountancy.'
  },
  'Arts / Humanities': {
    name: 'Arts / Humanities',
    badge: 'Law, Design, Psych',
    primaryInterests: ['Law, Debate & Governance', 'Psychology & Human Behavior', 'UI/UX & Visual Design', 'Media, Writing & Journalism'],
    recommendedDegreeId: 'deg_ballb',
    recommendedBranchId: 'ballb_cyberlaw',
    summary: 'Tailored strictly for corporate & cyber law, product UX design, behavioral psychology, and digital media leadership.'
  }
};

export const SCHOOL_INTEREST_OPTIONS: {
  id: string;
  label: string;
  category: "STEM & Tech" | "Creative & Design" | "Business & Money" | "Medical & Science" | "Humanities & Law";
  iconName: string;
  description: string;
  streamBadge: string;
  suitableStreams: string[];
}[] = [
  // 1. Science (PCM) - Strictly Math, Physics, Technology & Engineering
  { id: 'coding_software', label: 'Coding & Software', category: 'STEM & Tech', iconName: 'Code', description: 'Writing code, solving algorithms, building websites & scalable systems', streamBadge: 'Science (PCM)', suitableStreams: ['Science (PCM)'] },
  { id: 'ai_robotics', label: 'Artificial Intelligence & Robotics', category: 'STEM & Tech', iconName: 'Cpu', description: 'Smart systems, machine learning, autonomous drones, neural networks', streamBadge: 'Science (PCM)', suitableStreams: ['Science (PCM)'] },
  { id: 'math_logic', label: 'Mathematics & Logic', category: 'STEM & Tech', iconName: 'Calculator', description: 'Calculus, puzzle solving, discrete math, data structures', streamBadge: 'Science (PCM)', suitableStreams: ['Science (PCM)'] },
  { id: 'physics_space', label: 'Physics & Astronomy', category: 'STEM & Tech', iconName: 'Compass', description: 'Mechanics, electromagnetism, astrophysics, quantum principles', streamBadge: 'Science (PCM)', suitableStreams: ['Science (PCM)'] },
  { id: 'electronics_circuits', label: 'Electronics & Circuit Hardware', category: 'STEM & Tech', iconName: 'Zap', description: 'Semiconductor chips, microcontrollers, embedded IoT, VLSI circuits', streamBadge: 'Science (PCM)', suitableStreams: ['Science (PCM)'] },
  { id: 'environment_green', label: 'Environmental & Clean Energy', category: 'STEM & Tech', iconName: 'Leaf', description: 'Solar power grids, wind turbines, sustainable energy systems', streamBadge: 'Science (PCM)', suitableStreams: ['Science (PCM)'] },

  // 2. Science (PCB) - Strictly Biology, Chemistry, Medicine & Healthcare
  { id: 'biology_medicine', label: 'Biology & Medicine', category: 'Medical & Science', iconName: 'HeartPulse', description: 'Human anatomy, genetics, disease pathology, clinical patient care', streamBadge: 'Science (PCB)', suitableStreams: ['Science (PCB)'] },
  { id: 'biotech_genetics', label: 'Biotechnology & Life Sciences', category: 'Medical & Science', iconName: 'Dna', description: 'Bioinformatics, DNA sequencing, pharmaceuticals, mRNA vaccines', streamBadge: 'Science (PCB)', suitableStreams: ['Science (PCB)'] },
  { id: 'chemistry_materials', label: 'Chemistry & Pharmacology', category: 'Medical & Science', iconName: 'FlaskConical', description: 'Drug formulations, organic chemical reactions, molecular biochemistry', streamBadge: 'Science (PCB)', suitableStreams: ['Science (PCB)'] },
  { id: 'clinical_health', label: 'Healthcare & Clinical Diagnostics', category: 'Medical & Science', iconName: 'Activity', description: 'Hospital care, medical imaging, diagnostic labs, surgical techniques', streamBadge: 'Science (PCB)', suitableStreams: ['Science (PCB)'] },
  { id: 'ecology_wildlife', label: 'Ecology & Wildlife Conservation', category: 'Medical & Science', iconName: 'TreePine', description: 'Ecosystem conservation, animal physiology, biodiversity preservation', streamBadge: 'Science (PCB)', suitableStreams: ['Science (PCB)'] },

  // 3. Commerce with Math - Strictly Finance, Economics, Statistics & Business
  { id: 'business_finance', label: 'Business & Finance', category: 'Business & Money', iconName: 'TrendingUp', description: 'Stock markets, corporate valuation, startup investing, capital banking', streamBadge: 'Commerce with Math', suitableStreams: ['Commerce with Math'] },
  { id: 'economics_markets', label: 'Economics & Market Trends', category: 'Business & Money', iconName: 'Coins', description: 'Macroeconomics, inflation, monetary policy, global trade dynamics', streamBadge: 'Commerce with Math', suitableStreams: ['Commerce with Math'] },
  { id: 'math_stats', label: 'Mathematics & Applied Statistics', category: 'Business & Money', iconName: 'LineChart', description: 'Quantitative modeling, financial math, actuarial statistics, risk', streamBadge: 'Commerce with Math', suitableStreams: ['Commerce with Math'] },
  { id: 'accounting_tax', label: 'Accounting, Taxation & Audit', category: 'Business & Money', iconName: 'FileSpreadsheet', description: 'Corporate balances, GST/Income tax regulations, statutory audits', streamBadge: 'Commerce with Math', suitableStreams: ['Commerce with Math'] },
  { id: 'business_strategy', label: 'Entrepreneurship & Business Strategy', category: 'Business & Money', iconName: 'Briefcase', description: 'Enterprise management, commercial contracts, venture scaling', streamBadge: 'Commerce with Math', suitableStreams: ['Commerce with Math'] },

  // 4. Arts / Humanities - Strictly Law, Design, Psychology & Social Sciences
  { id: 'law_debate', label: 'Law, Debate & Governance', category: 'Humanities & Law', iconName: 'Scale', description: 'Constitutional law, public policy, moot court debating, justice', streamBadge: 'Arts / Humanities', suitableStreams: ['Arts / Humanities'] },
  { id: 'psychology_behavior', label: 'Psychology & Human Behavior', category: 'Humanities & Law', iconName: 'Brain', description: 'Cognitive science, mental wellness, counseling, emotional dynamics', streamBadge: 'Arts / Humanities', suitableStreams: ['Arts / Humanities'] },
  { id: 'design_uiux', label: 'UI/UX & Visual Design', category: 'Creative & Design', iconName: 'Palette', description: 'Digital product design, user interface aesthetics, Figma wireframes', streamBadge: 'Arts / Humanities', suitableStreams: ['Arts / Humanities'] },
  { id: 'media_journalism', label: 'Media, Writing & Journalism', category: 'Humanities & Law', iconName: 'PenTool', description: 'Investigative reporting, content creation, digital news broadcasting', streamBadge: 'Arts / Humanities', suitableStreams: ['Arts / Humanities'] },
  { id: 'sociology_intl', label: 'Sociology & International Relations', category: 'Humanities & Law', iconName: 'Globe', description: 'Foreign diplomacy, cultural anthropology, geopolitics & human rights', streamBadge: 'Arts / Humanities', suitableStreams: ['Arts / Humanities'] }
];

export function getInterestsForStream(stream?: string) {
  if (!stream || stream === 'All Streams') return SCHOOL_INTEREST_OPTIONS;
  const streamLower = stream.toLowerCase().trim();
  return SCHOOL_INTEREST_OPTIONS.filter(opt =>
    opt.suitableStreams.some(s => s.toLowerCase().trim() === streamLower)
  );
}

export const BACHELOR_BRANCHES_DATABASE: BachelorBranch[] = [
  // 1. B.Tech in Computer Science & Engineering (CSE)
  {
    id: "btech_cse",
    degree_type: "B.Tech / B.E.",
    branch_name: "Computer Science & Engineering (CSE)",
    category: "Engineering & Technology",
    duration_years: 4,
    recommended_streams: ["Science (PCM)", "Science with Math"],
    matching_interests: ["Coding & Software", "Mathematics & Logic", "Artificial Intelligence & Robotics"],
    tagline: "The gold standard undergraduate engineering degree for building world-class software, scalable systems, and cloud algorithms.",
    overview: "Covers computational theory, programming languages, operating systems, cloud microservices, and database systems. You will learn how modern computing works from silicon architecture to full-stack cloud software.",
    why_fits_interests: "Directly matches your passion for coding, computational problem-solving, and building software applications from scratch.",
    core_college_subjects: [
      "Data Structures & Algorithms",
      "Operating Systems & Linux Internals",
      "Database Management Systems (SQL & NoSQL)",
      "Computer Networks & Security",
      "Object-Oriented Programming (Java / C++)",
      "Discrete Mathematics & Theory of Computation"
    ],
    emerging_specializations: [
      "Cloud Computing & Distributed Systems",
      "DevOps & Site Reliability Engineering",
      "Full Stack Web & Mobile Architecture"
    ],
    top_career_outcomes: [
      { title: "Software Development Engineer (SDE)", avg_starting_salary: "$95,000 - $130,000", growth_outlook: "Very High" },
      { title: "Cloud Architecture Engineer", avg_starting_salary: "$98,000 - $135,000", growth_outlook: "Very High" },
      { title: "Systems Engineer", avg_starting_salary: "$88,000 - $120,000", growth_outlook: "High" }
    ],
    entrance_exams: ["JEE Main & Advanced", "BITSAT", "State Engineering CETs", "SAT / AP Computer Science"],
    free_youtube_foundations: [
      {
        title: "CS50: Introduction to Computer Science (Full Harvard Course)",
        channel: "freeCodeCamp.org / Harvard University",
        duration: "24 Hours Full Course",
        youtube_url: "https://www.youtube.com/watch?v=8mAITcNt710",
        syllabus_focus: "C, Python, Algorithms, Memory Management, Web Development"
      },
      {
        title: "Data Structures Easy to Advanced Course (Full Tutorial)",
        channel: "freeCodeCamp.org",
        duration: "8 Hours",
        youtube_url: "https://www.youtube.com/watch?v=RBSGKlAvoiM",
        syllabus_focus: "Arrays, Linked Lists, Binary Search Trees, Graphs, Hash Tables"
      }
    ],
    free_starter_course: {
      title: "Harvard CS50x - Introduction to Computer Science",
      provider: "edX / Harvard Online",
      url: "https://www.edx.org/course/introduction-computer-science-harvardx-cs50x"
    }
  },

  // 2. B.Tech in Artificial Intelligence & Machine Learning (AI & ML)
  {
    id: "btech_aiml",
    degree_type: "B.Tech / B.E.",
    branch_name: "Artificial Intelligence & Machine Learning (AI/ML)",
    category: "Engineering & Technology",
    duration_years: 4,
    recommended_streams: ["Science (PCM)", "Math Mandatory"],
    matching_interests: ["Artificial Intelligence & Robotics", "Coding & Software", "Mathematics & Logic"],
    tagline: "Pioneer the next frontier of Generative AI, computer vision, natural language models, and autonomous intelligence.",
    overview: "A specialized engineering program combining rigorous mathematical foundations (linear algebra, probability) with deep learning architectures, PyTorch, computer vision, and NLP.",
    why_fits_interests: "Perfect for students captivated by neural networks, intelligent agents, and automating complex decision-making with code and math.",
    core_college_subjects: [
      "Foundations of Machine Learning & Statistical Inference",
      "Deep Learning & Neural Architectures (PyTorch / TensorFlow)",
      "Computer Vision & Image Processing",
      "Natural Language Processing & Large Language Models",
      "Linear Algebra & Multivariable Optimization",
      "Reinforcement Learning & Robotics"
    ],
    emerging_specializations: [
      "Generative AI & LLM Engineering",
      "Autonomous Robotics & Edge Vision",
      "MLOps & Scalable AI Infrastructure"
    ],
    top_career_outcomes: [
      { title: "AI/ML Engineer", avg_starting_salary: "$105,000 - $145,000", growth_outlook: "Very High" },
      { title: "Computer Vision Specialist", avg_starting_salary: "$100,000 - $140,000", growth_outlook: "Very High" },
      { title: "Data & Model Pipeline Engineer", avg_starting_salary: "$95,000 - $130,000", growth_outlook: "High" }
    ],
    entrance_exams: ["JEE Main & Advanced", "BITSAT", "SAT Math Level 2", "University Entrance Exams"],
    free_youtube_foundations: [
      {
        title: "Deep Learning Specialization - Andrew Ng Lecture Series",
        channel: "DeepLearningAI",
        duration: "Full Course Playlist",
        youtube_url: "https://www.youtube.com/playlist?list=PLkDaE6sCZn6Ec-XTbcX1uRg2_u4xOEky0",
        syllabus_focus: "Neural Networks, Backprop, CNNs, Sequence Models"
      },
      {
        title: "Python Machine Learning for Beginners (Hands-on Scikit-Learn)",
        channel: "freeCodeCamp.org",
        duration: "10 Hours",
        youtube_url: "https://www.youtube.com/watch?v=NWONeJKn6kc",
        syllabus_focus: "Data preprocessing, linear regression, decision trees, model evaluation"
      }
    ],
    free_starter_course: {
      title: "Google Machine Learning Crash Course with TensorFlow APIs",
      provider: "Google Developers",
      url: "https://developers.google.com/machine-learning/crash-course"
    }
  },

  // 3. B.Des in UI/UX & Interaction Design
  {
    id: "bdes_uiux",
    degree_type: "B.Des (Bachelor of Design)",
    branch_name: "UI/UX & Interaction Design",
    category: "Design & Creative Media",
    duration_years: 4,
    recommended_streams: ["Any Stream", "Arts / Science / Commerce"],
    matching_interests: ["UI/UX & Visual Design", "Coding & Software", "Psychology & Human Behavior"],
    tagline: "Blend visual creativity, human psychology, and technology to architect delightful digital interfaces for web, mobile, and AR/VR.",
    overview: "A studio-based degree focusing on user research, empathy mapping, design thinking, wireframing, Figma design systems, motion graphics, and usability testing.",
    why_fits_interests: "Combines your creative visual instinct with technology and an understanding of human user behavior without requiring hardcore math.",
    core_college_subjects: [
      "Visual Design Principles & Typography",
      "User Experience (UX) Research & Fieldwork",
      "Interactive Prototyping & Figma Design Systems",
      "Cognitive Psychology & Ergonomics",
      "Information Architecture & User Flow Mapping",
      "Design Systems & Front-End Design Code (HTML/CSS/JS)"
    ],
    emerging_specializations: [
      "Spatial Computing (Apple Vision Pro & Meta Quest UI)",
      "Design Systems Engineering",
      "Voice & AI Conversational Interface Design"
    ],
    top_career_outcomes: [
      { title: "Product Designer / UX Designer", avg_starting_salary: "$82,000 - $115,000", growth_outlook: "High" },
      { title: "UI & Visual System Designer", avg_starting_salary: "$78,000 - $110,000", growth_outlook: "High" },
      { title: "User Experience Researcher (UXR)", avg_starting_salary: "$80,000 - $112,000", growth_outlook: "High" }
    ],
    entrance_exams: ["UCEED", "NID DAT", "NIFT Entrance Exam", "Design Portfolio Review & Interview"],
    free_youtube_foundations: [
      {
        title: "Figma UI UX Design Essentials - Full Course for Beginners",
        channel: "freeCodeCamp.org",
        duration: "12 Hours Masterclass",
        youtube_url: "https://www.youtube.com/watch?v=c9Wg6Cb_YlU",
        syllabus_focus: "Figma tools, Auto Layout, Components, Wireframing, Color theory"
      },
      {
        title: "User Experience (UX) Design Full Course",
        channel: "CalArts Online / Coursera Free Audit",
        duration: "4 Weeks",
        youtube_url: "https://www.youtube.com/results?search_query=ui+ux+design+full+course",
        syllabus_focus: "User persona creation, usability heuristics, clickable prototypes"
      }
    ],
    free_starter_course: {
      title: "Google UX Design Professional Certificate (Free Audit on Coursera)",
      provider: "Google UX Team",
      url: "https://www.coursera.org/professional-certificates/google-ux-design"
    }
  },

  // 4. B.Sc (Hons) in Data Science & Applied Analytics
  {
    id: "bsc_datascience",
    degree_type: "B.Sc (Hons) / B.S.",
    branch_name: "Data Science & Applied Mathematics",
    category: "Pure & Applied Sciences",
    duration_years: 3,
    recommended_streams: ["Science (PCM)"],
    matching_interests: ["Mathematics & Logic", "Coding & Software", "Artificial Intelligence & Robotics"],
    tagline: "Unlock strategic patterns, predictive statistics, and algorithmic decision models from massive digital datasets.",
    overview: "Focuses on mathematical statistics, probability models, Python/R programming, SQL database query engines, and business data visualization.",
    why_fits_interests: "Ideal for analytical minds who love mathematics, quantitative modeling, statistics, and solving real-world challenges using numbers and data.",
    core_college_subjects: [
      "Applied Statistical Modeling & Probability Theory",
      "Linear Algebra, Matrices & Vector Calculus",
      "Python for Scientific Computing (NumPy, Pandas)",
      "SQL, Relational Databases & Data Warehousing",
      "Exploratory Data Analysis & Tableau Visualizations",
      "Machine Learning Algorithms & Predictive Analytics"
    ],
    emerging_specializations: [
      "Quantitative Financial Modeling",
      "Healthcare & Clinical Data Informatics",
      "Big Data Cloud Pipelines (Apache Spark)"
    ],
    top_career_outcomes: [
      { title: "Data Analyst / Analytics Consultant", avg_starting_salary: "$78,000 - $105,000", growth_outlook: "Very High" },
      { title: "Associate Data Scientist", avg_starting_salary: "$90,000 - $125,000", growth_outlook: "Very High" },
      { title: "Business Intelligence Developer", avg_starting_salary: "$80,000 - $110,000", growth_outlook: "High" }
    ],
    entrance_exams: ["CUET", "University Merit / Entrance Exams", "SAT Math", "KVPY / ISI Entrance"],
    free_youtube_foundations: [
      {
        title: "Data Analysis with Python Course - Numpy, Pandas, Matplotlib",
        channel: "freeCodeCamp.org",
        duration: "4 Hours",
        youtube_url: "https://www.youtube.com/watch?v=r-uOLxNrNk8",
        syllabus_focus: "Data cleaning, aggregations, dataframes, chart plotting"
      },
      {
        title: "Statistics for Data Science (Full University Lecture Series)",
        channel: "freeCodeCamp.org",
        duration: "8 Hours",
        youtube_url: "https://www.youtube.com/watch?v=xxpc-HPKN28",
        syllabus_focus: "Standard deviation, hypothesis testing, p-values, regression"
      }
    ],
    free_starter_course: {
      title: "IBM What is Data Science? (Open edX / Coursera Free Audit)",
      provider: "IBM Skills Network",
      url: "https://www.coursera.org/learn/what-is-datascience"
    }
  },

  // 5. B.Tech in Electronics & Communication Engineering (ECE)
  {
    id: "btech_ece",
    degree_type: "B.Tech / B.E.",
    branch_name: "Electronics & Communication Engineering (ECE)",
    category: "Engineering & Technology",
    duration_years: 4,
    recommended_streams: ["Science (PCM)"],
    matching_interests: ["Physics & Astronomy", "Coding & Software", "Artificial Intelligence & Robotics"],
    tagline: "Architect semiconductor chips, 5G/6G wireless communications, microprocessors, and IoT hardware devices.",
    overview: "Bridges the gap between physical hardware and code. You study microchip silicon design (VLSI), signals, embedded systems, microcontrollers (ARM, ESP32), and antenna communication.",
    why_fits_interests: "Satisfies your fascination with physical hardware circuits, physics, communication signals, and embedded programming.",
    core_college_subjects: [
      "Digital Electronics & Logic Circuit Design",
      "Signals & Systems / Digital Signal Processing (DSP)",
      "Microprocessors & Microcontroller Architecture",
      "VLSI Chip Design & Verilog HDL",
      "Wireless & Satellite Communication Systems",
      "Embedded C Programming & IoT Protocols"
    ],
    emerging_specializations: [
      "Semiconductor Fabrication & VLSI Architecture",
      "Internet of Things (IoT) & Smart Sensors",
      "Autonomous Vehicle Radar & LiDAR Electronics"
    ],
    top_career_outcomes: [
      { title: "VLSI / Silicon Design Engineer", avg_starting_salary: "$92,000 - $130,000", growth_outlook: "Very High" },
      { title: "Embedded Firmware Engineer", avg_starting_salary: "$88,000 - $122,000", growth_outlook: "High" },
      { title: "Telecom & Wireless Systems Engineer", avg_starting_salary: "$85,000 - $118,000", growth_outlook: "High" }
    ],
    entrance_exams: ["JEE Main & Advanced", "BITSAT", "State Engineering Exams"],
    free_youtube_foundations: [
      {
        title: "Introduction to Embedded Systems and Microcontrollers",
        channel: "Ben Eater",
        duration: "Playlist Series",
        youtube_url: "https://www.youtube.com/playlist?list=PLowKtXNTBypGqImE405J2565dvjafglHU",
        syllabus_focus: "Building an 8-bit computer from scratch, clock modules, registers"
      },
      {
        title: "Digital Logic Design Full University Course",
        channel: "Neso Academy",
        duration: "Comprehensive Lecture Series",
        youtube_url: "https://www.youtube.com/playlist?list=PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm",
        syllabus_focus: "Boolean algebra, logic gates, flip flops, counters, state machines"
      }
    ],
    free_starter_course: {
      title: "MIT OpenCourseWare: Circuits and Electronics (6.002)",
      provider: "MIT OCW",
      url: "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/"
    }
  },

  // 6. B.Tech in Robotics & Mechatronics Engineering
  {
    id: "btech_robotics",
    degree_type: "B.Tech / B.E.",
    branch_name: "Robotics & Mechatronics Engineering",
    category: "Engineering & Technology",
    duration_years: 4,
    recommended_streams: ["Science (PCM)"],
    matching_interests: ["Artificial Intelligence & Robotics", "Physics & Astronomy", "Coding & Software"],
    tagline: "Build intelligent physical machines, autonomous drones, robotic arms, and industrial cyber-physical systems.",
    overview: "An interdisciplinary fusion of mechanical engineering, electronics, and software algorithms for robotics, actuators, sensors, and computer vision guidance.",
    why_fits_interests: "Perfect for students who love both hands-on mechanics and software, wanting to bring physical robots to life.",
    core_college_subjects: [
      "Robotic Kinematics & Dynamics",
      "Sensors, Actuators & Motor Drivers",
      "Control Systems & Feedback Loops",
      "Robot Operating System (ROS 2) & C++",
      "Computer Vision for Autonomous Guidance",
      "Mechatronics System Design & CAD Modeling"
    ],
    emerging_specializations: [
      "Autonomous Mobile Robots (AMR)",
      "Surgical & Medical Robotics",
      "Industrial Cobots & Factory Automation"
    ],
    top_career_outcomes: [
      { title: "Robotics Engineer", avg_starting_salary: "$92,000 - $132,000", growth_outlook: "Very High" },
      { title: "Automation & Control Systems Engineer", avg_starting_salary: "$86,000 - $120,000", growth_outlook: "High" },
      { title: "Mechatronics Specialist", avg_starting_salary: "$85,000 - $118,000", growth_outlook: "High" }
    ],
    entrance_exams: ["JEE Main & Advanced", "BITSAT", "University Technical Tests"],
    free_youtube_foundations: [
      {
        title: "Modern Robotics: Mechanics, Planning, and Control",
        channel: "Northwestern Robotics",
        duration: "Full Course Series",
        youtube_url: "https://www.youtube.com/playlist?list=PLggLP4f-rq02vX0OQQ5vqC61pxCT57A0c",
        syllabus_focus: "Forward/inverse kinematics, transformation matrices, motion control"
      },
      {
        title: "ROS 2 Basics for Beginners - Python & C++",
        channel: "The Construct",
        duration: "5 Hours",
        youtube_url: "https://www.youtube.com/results?search_query=ros2+basics+for+beginners",
        syllabus_focus: "Nodes, topics, services, URDF robot modeling"
      }
    ],
    free_starter_course: {
      title: "Introduction to Robotics (Stanford Online Free Lecture Series)",
      provider: "Stanford Engineering Everywhere",
      url: "https://see.stanford.edu/Course/CS223A"
    }
  },

  // 7. B.Tech in Biotechnology & Bioinformatics
  {
    id: "btech_biotech",
    degree_type: "B.Tech / B.Sc (Hons)",
    branch_name: "Biotechnology & Bioinformatics",
    category: "Medical & Healthcare",
    duration_years: 4,
    recommended_streams: ["Science (PCB)", "Science (PCMB)", "Math or Bio"],
    matching_interests: ["Biology & Medicine", "Biotechnology & Life Sciences", "Coding & Software"],
    tagline: "Engineer molecular biology, genetic therapeutics, mRNA vaccines, and computational DNA sequence algorithms.",
    overview: "Merges cellular biology, genetics, and chemistry with high-performance computational data science to discover new drugs, bio-fuels, and agricultural breakthroughs.",
    why_fits_interests: "Bridges the beauty of biological sciences with technology, computer code, and lab experimentation.",
    core_college_subjects: [
      "Molecular Biology & Genetic Engineering",
      "Bioinformatics Algorithms & Sequence Alignment",
      "Bioprocess Engineering & Fermentation Tech",
      "Immunology & Vaccine Technology",
      "Python for Computational Genomics",
      "Structural Biochemistry & Protein Modeling"
    ],
    emerging_specializations: [
      "CRISPR & Gene Editing Therapy",
      "Computational Drug Discovery & AI Bio",
      "Synthetic Biology & Sustainable Biomaterials"
    ],
    top_career_outcomes: [
      { title: "Bioinformatics Scientist", avg_starting_salary: "$85,000 - $120,000", growth_outlook: "Very High" },
      { title: "Biotech Process Engineer", avg_starting_salary: "$78,000 - $110,000", growth_outlook: "High" },
      { title: "Genomics Research Associate", avg_starting_salary: "$75,000 - $105,000", growth_outlook: "High" }
    ],
    entrance_exams: ["NEET", "JEE Main (for B.Tech Biotech)", "CUET", "University Merit"],
    free_youtube_foundations: [
      {
        title: "Introduction to Genomics & Molecular Biology",
        channel: "MIT OpenCourseWare (7.01SC)",
        duration: "Full Course Series",
        youtube_url: "https://www.youtube.com/playlist?list=PLUl4u3cNGP63lmSVluMNQK7fU6_VzoQMu",
        syllabus_focus: "DNA replication, transcription, translation, genetic diseases"
      },
      {
        title: "Bioinformatics for Beginners (Python & Biopython)",
        channel: "Bioinformatics Coach / freeCodeCamp",
        duration: "6 Hours",
        youtube_url: "https://www.youtube.com/results?search_query=bioinformatics+for+beginners+python",
        syllabus_focus: "FASTA sequences, BLAST alignment, phylogenetic trees"
      }
    ],
    free_starter_course: {
      title: "Biology Meets Programming: Bioinformatics for Beginners",
      provider: "UC San Diego / Coursera Free Audit",
      url: "https://www.coursera.org/learn/bioinformatics"
    }
  },

  // 8. B.B.A. in FinTech & Financial Analytics
  {
    id: "bba_fintech",
    degree_type: "B.B.A. (Bachelor of Business Admin)",
    branch_name: "FinTech & Financial Analytics",
    category: "Business & Management",
    duration_years: 3,
    recommended_streams: ["Commerce with Math"],
    matching_interests: ["Business & Finance", "Economics & Market Trends", "Mathematics & Applied Statistics", "Accounting, Taxation & Audit"],
    tagline: "Master modern algorithmic finance, digital banking, blockchain payments, and quantitative investment analytics.",
    overview: "Combines fundamental corporate finance, capital markets, and corporate valuation with financial technology: payment gateways, algorithmic trading, and Python financial analytics.",
    why_fits_interests: "Tailored for students who love markets, investing, money, and understanding how technology is revolutionizing world banking.",
    core_college_subjects: [
      "Corporate Finance & Financial Accounting",
      "Financial Econometrics & Time Series Modeling",
      "FinTech Technologies & Digital Banking Platforms",
      "Python for Quantitative Finance",
      "Investment Analysis & Portfolio Management",
      "Blockchain, Cryptocurrencies & Regulatory Compliance"
    ],
    emerging_specializations: [
      "Algorithmic Trading & Quantitative Analysis",
      "Decentralized Finance (DeFi) & Smart Contracts",
      "Risk Tech & Fraud Detection Analytics"
    ],
    top_career_outcomes: [
      { title: "Financial Analyst / FinTech Associate", avg_starting_salary: "$76,000 - $110,000", growth_outlook: "High" },
      { title: "Quantitative Trading Analyst", avg_starting_salary: "$95,000 - $140,000", growth_outlook: "Very High" },
      { title: "Investment Banking Analyst", avg_starting_salary: "$90,000 - $135,000", growth_outlook: "High" }
    ],
    entrance_exams: ["IPMAT", "CUET", "SET", "SAT / High School GPA"],
    free_youtube_foundations: [
      {
        title: "Financial Markets with Prof. Robert Shiller (Yale University)",
        channel: "Yale Courses",
        duration: "Full Lecture Series",
        youtube_url: "https://www.youtube.com/playlist?list=PL8FB14A2200B87185",
        syllabus_focus: "Risk management, equities, bonds, banking, behavioral finance"
      },
      {
        title: "Financial Modeling and Valuation in Excel Tutorial",
        channel: "freeCodeCamp.org",
        duration: "3 Hours",
        youtube_url: "https://www.youtube.com/watch?v=k-aQo0hT2L8",
        syllabus_focus: "DCF models, balance sheets, income statements, CAGR analysis"
      }
    ],
    free_starter_course: {
      title: "FinTech: Foundations, Payments, and Regulations",
      provider: "Wharton School / Coursera Free Audit",
      url: "https://www.coursera.org/learn/wharton-fintech-foundations"
    }
  },

  // 8b. B.Com (Hons) in Accounting, Taxation & Financial Auditing
  {
    id: "bcom_accounting",
    degree_type: "B.Com (Hons)",
    branch_name: "Accounting, Taxation & Financial Auditing",
    category: "Business & Management",
    duration_years: 3,
    recommended_streams: ["Commerce with Math"],
    matching_interests: ["Accounting, Taxation & Audit", "Business & Finance", "Economics & Market Trends", "Mathematics & Applied Statistics"],
    tagline: "Master corporate audits, direct/indirect taxation, statutory financial statements, and forensic accounting.",
    overview: "Prepares students for premier credentials (CA, ACCA, CPA, CMA) through rigorous study of IFRS reporting, corporate tax laws, cost accounting, and compliance assurance.",
    why_fits_interests: "Directly matches your interest in commerce, numbers, financial accounting, and corporate tax regulations.",
    core_college_subjects: [
      "Advanced Financial Accounting & IFRS Reporting",
      "Corporate Income Tax & GST Law",
      "Auditing Principles & Forensic Investigation",
      "Cost & Management Accounting",
      "Corporate & Securities Law",
      "Financial Management & Capital Budgeting"
    ],
    emerging_specializations: [
      "Forensic Accounting & Fraud Auditing",
      "International Tax Compliance & Transfer Pricing",
      "Cloud ERP & Automated Accounting Systems"
    ],
    top_career_outcomes: [
      { title: "Chartered Accountant (CA) / Audit Senior", avg_starting_salary: "$82,000 - $120,000", growth_outlook: "Very High" },
      { title: "Corporate Taxation Specialist", avg_starting_salary: "$78,000 - $112,000", growth_outlook: "High" },
      { title: "Financial Controller / Internal Auditor", avg_starting_salary: "$85,000 - $125,000", growth_outlook: "High" }
    ],
    entrance_exams: ["CUET", "CA Foundation", "University Merit Tests"],
    free_youtube_foundations: [
      {
        title: "Accounting 101: Learn Financial Accounting Basics",
        channel: "Accounting Stuff",
        duration: "Complete Course Playlist",
        youtube_url: "https://www.youtube.com/playlist?list=PL_Kuz7v44x77z7Vw_pP3JvM3d1r4Pz3-g",
        syllabus_focus: "Debits, credits, balance sheets, income statements, trial balance"
      }
    ],
    free_starter_course: {
      title: "Introduction to Financial Accounting (Wharton Online / Coursera)",
      provider: "Wharton School of the University of Pennsylvania",
      url: "https://www.coursera.org/learn/wharton-accounting"
    }
  },

  // 9. B.A. / B.A. LL.B in Law & Technology Governance
  {
    id: "ballb_cyberlaw",
    degree_type: "5-Year Integrated B.A. LL.B (Hons)",
    branch_name: "Corporate, Cyber & Intellectual Property Law",
    category: "Law & Humanities",
    duration_years: 5,
    recommended_streams: ["Any Stream", "Humanities / Commerce / Science"],
    matching_interests: ["Law, Debate & Governance", "Psychology & Human Behavior", "Coding & Software"],
    tagline: "Defend digital privacy, draft cross-border commercial contracts, and govern AI ethics in the court of law.",
    overview: "A comprehensive 5-year integrated law degree blending constitutional and corporate legal doctrine with modern cyber law, intellectual property (patents, copyright), and tech regulations.",
    why_fits_interests: "Perfect for students with strong argument, debating, and analytical skills who want to influence policy, justice, and corporate contracts.",
    core_college_subjects: [
      "Constitutional Law & Jurisprudence",
      "Corporate Law & Mergers & Acquisitions",
      "Cyber Law, Data Protection & Privacy (GDPR)",
      "Intellectual Property Rights (IPR & Patent Law)",
      "Moot Court Advocacy & Trial Procedures",
      "International Trade Law & Arbitration"
    ],
    emerging_specializations: [
      "Artificial Intelligence Ethics & Tech Policy",
      "Data Protection & Cross-Border Privacy Law",
      "Venture Capital & Startup Legal Advisory"
    ],
    top_career_outcomes: [
      { title: "Corporate Legal Associate", avg_starting_salary: "$85,000 - $125,000", growth_outlook: "High" },
      { title: "Cyber Law & Privacy Counsel", avg_starting_salary: "$90,000 - $130,000", growth_outlook: "Very High" },
      { title: "Intellectual Property Attorney", avg_starting_salary: "$92,000 - $135,000", growth_outlook: "High" }
    ],
    entrance_exams: ["CLAT", "LSAT", "AILET", "State Law Entrance Tests"],
    free_youtube_foundations: [
      {
        title: "Justice: What's the Right Thing to Do? (Harvard University)",
        channel: "Harvard University / Michael Sandel",
        duration: "Full 12 Episode Series",
        youtube_url: "https://www.youtube.com/playlist?list=PL30C13C91CFFEFE96",
        syllabus_focus: "Moral dilemmas, constitutional ethics, legal philosophy, rights"
      },
      {
        title: "Introduction to Cyber Law and Digital Rights",
        channel: "Coursera / edX Open Lectures",
        duration: "Lecture Series",
        youtube_url: "https://www.youtube.com/results?search_query=introduction+to+cyber+law+lecture",
        syllabus_focus: "Data breach liability, digital evidence, internet jurisdiction"
      }
    ],
    free_starter_course: {
      title: "An Introduction to American Law (Penn Law Free Audit)",
      provider: "University of Pennsylvania Law",
      url: "https://www.coursera.org/learn/american-law"
    }
  },

  // 10. B.Des in Game Development & 3D Interactive Media
  {
    id: "bdes_gamedev",
    degree_type: "B.Des / B.Sc",
    branch_name: "Game Design & 3D Interactive Media",
    category: "Design & Creative Media",
    duration_years: 4,
    recommended_streams: ["Any Stream", "Science or Arts"],
    matching_interests: ["Game Dev & 3D Animation", "Coding & Software", "UI/UX & Visual Design"],
    tagline: "Build immersive AAA game worlds, interactive physics mechanics, character assets, and VR environments.",
    overview: "Combines creative world-building, 3D character modeling in Blender/Maya, level design, and programming in Unreal Engine (C++) and Unity (C#).",
    why_fits_interests: "Turns your love for video games, 3D art, and programming into a high-demand creative engineering career.",
    core_college_subjects: [
      "Game Mechanics & Level Design",
      "3D Modeling, Texturing & Rigging (Blender / Maya)",
      "Real-Time Game Engines (Unreal Engine 5 & Unity)",
      "Game Physics, Math & C# / C++ Scripting",
      "Interactive Storytelling & Sound Design",
      "Virtual Reality (VR) & Augmented Reality (AR) Systems"
    ],
    emerging_specializations: [
      "Virtual Production & Metaverse Environments",
      "AI NPC Behaviors & Procedural Generation",
      "Haptic & Spatial Audio Systems"
    ],
    top_career_outcomes: [
      { title: "Game Designer / Level Designer", avg_starting_salary: "$75,000 - $105,000", growth_outlook: "High" },
      { title: "3D Technical Artist", avg_starting_salary: "$80,000 - $115,000", growth_outlook: "High" },
      { title: "Unreal Engine Developer", avg_starting_salary: "$85,000 - $120,000", growth_outlook: "Very High" }
    ],
    entrance_exams: ["Creative Portfolio Review", "UCEED", "University Design Tests"],
    free_youtube_foundations: [
      {
        title: "Unreal Engine 5 Beginner Tutorial - Learn UE5 in 5 Hours",
        channel: "freeCodeCamp.org",
        duration: "5 Hours Hands-on Project",
        youtube_url: "https://www.youtube.com/watch?v=gQmiqmxJMtA",
        syllabus_focus: "Blueprints, Nanite, Lumen lighting, physics, character setup"
      },
      {
        title: "Blender 4.0 Beginner Donut Tutorial Series",
        channel: "Blender Guru",
        duration: "14 Part Tutorial Series",
        youtube_url: "https://www.youtube.com/playlist?list=PATL0zWvL8mF6L8yGZq",
        syllabus_focus: "Mesh modeling, sculpting, shaders, lighting, camera rendering"
      }
    ],
    free_starter_course: {
      title: "CS50's Introduction to Game Development",
      provider: "Harvard University Online",
      url: "https://cs50.harvard.edu/games/2018/"
    }
  },

  // 11. B.A. in Psychology & Cognitive Science
  {
    id: "ba_psychology",
    degree_type: "B.A. (Hons) / B.Sc",
    branch_name: "Cognitive Science & Clinical Psychology",
    category: "Law & Humanities",
    duration_years: 3,
    recommended_streams: ["Any Stream", "Humanities / Science / Commerce"],
    matching_interests: ["Psychology & Human Behavior", "Biology & Medicine", "UI/UX & Visual Design"],
    tagline: "Decipher human thoughts, brain mechanics, emotional health, and mental decision frameworks.",
    overview: "Studies cognitive processes, neuropsychology, developmental psychology, psychopathology, research statistics, and counseling methodologies.",
    why_fits_interests: "Perfect for compassionate, observant students interested in how people think, feel, interact, and heal.",
    core_college_subjects: [
      "Introduction to Cognitive Psychology & Memory",
      "Biological Basis of Behavior & Neuroanatomy",
      "Developmental & Child Psychology",
      "Psychological Assessment, Testing & Statistics",
      "Abnormal Psychology & Clinical Interventions",
      "Social Psychology & Group Dynamics"
    ],
    emerging_specializations: [
      "Behavioral UX Architecture for Tech Products",
      "Organizational & Industrial Psychology",
      "Neurodiversity Counseling & Wellness Tech"
    ],
    top_career_outcomes: [
      { title: "Behavioral Analyst / HR Specialist", avg_starting_salary: "$65,000 - $90,000", growth_outlook: "High" },
      { title: "User Behavior Researcher", avg_starting_salary: "$78,000 - $108,000", growth_outlook: "High" },
      { title: "Clinical Counselor (Postgrad Track)", avg_starting_salary: "$70,000 - $95,000", growth_outlook: "High" }
    ],
    entrance_exams: ["CUET", "University Merit", "SAT"],
    free_youtube_foundations: [
      {
        title: "Introduction to Psychology (MIT 9.00SC - Full University Course)",
        channel: "MIT OpenCourseWare",
        duration: "Full Lecture Series",
        youtube_url: "https://www.youtube.com/playlist?list=PLUl4u3cNGP60B0PQ89Tffb_oF_QeZJq6i",
        syllabus_focus: "Brain biology, sensation, perception, consciousness, psych disorders"
      },
      {
        title: "CrashCourse Psychology",
        channel: "CrashCourse / Hank Green",
        duration: "40 Episode Animated Series",
        youtube_url: "https://www.youtube.com/playlist?list=PL8dPuuaLjXtOPRKzVLY0jJY-uHOH9KVU6",
        syllabus_focus: "Memory, emotional regulation, conditioning, social psychology"
      }
    ],
    free_starter_course: {
      title: "Yale's Introduction to Psychology with Paul Bloom",
      provider: "Yale Online / Coursera Free Audit",
      url: "https://www.coursera.org/learn/introduction-psych"
    }
  },

  // 12. B.Tech in Environmental Engineering & Renewable Energy
  {
    id: "btech_cleanenergy",
    degree_type: "B.Tech / B.E.",
    branch_name: "Environmental & Sustainable Energy Engineering",
    category: "Engineering & Technology",
    duration_years: 4,
    recommended_streams: ["Science (PCM)"],
    matching_interests: ["Environmental & Clean Energy", "Physics & Astronomy", "Chemistry & Nanotechnology"],
    tagline: "Design solar power grids, wind farms, carbon capture systems, and clean water ecosystems for planet Earth.",
    overview: "Combines thermodynamics, fluid mechanics, and environmental chemistry with green power generation: solar photovoltaics, battery storage, and climate modeling.",
    why_fits_interests: "Directly empowers high school students passionate about combating climate change and pioneering green energy tech.",
    core_college_subjects: [
      "Thermodynamics & Energy Conversion",
      "Solar, Wind & Renewable Power Systems",
      "Water Purification & Ecological Engineering",
      "Battery Storage & Hydrogen Fuel Cells",
      "Environmental Impact Assessment (EIA)",
      "Carbon Capture & Sustainable Urban Design"
    ],
    emerging_specializations: [
      "Grid Energy Storage & Battery Tech",
      "ESG (Environmental Social Governance) Tech",
      "Smart Cities & Zero-Emission Infrastructure"
    ],
    top_career_outcomes: [
      { title: "Renewable Energy Systems Engineer", avg_starting_salary: "$82,000 - $115,000", growth_outlook: "Very High" },
      { title: "Environmental Consultant", avg_starting_salary: "$74,000 - $102,000", growth_outlook: "High" },
      { title: "Solar Power Grid Project Engineer", avg_starting_salary: "$80,000 - $112,000", growth_outlook: "High" }
    ],
    entrance_exams: ["JEE Main & Advanced", "State Engineering CETs"],
    free_youtube_foundations: [
      {
        title: "Renewable Energy Technology (MIT OpenCourseWare)",
        channel: "MIT OCW",
        duration: "Full Course Playlist",
        youtube_url: "https://www.youtube.com/results?search_query=renewable+energy+mit+ocw+lecture",
        syllabus_focus: "Solar PV efficiency, wind turbine aerodynamics, grid storage"
      },
      {
        title: "Energy & Climate Change Essentials",
        channel: "Khan Academy",
        duration: "Video Series",
        youtube_url: "https://www.youtube.com/results?search_query=energy+climate+change+khan+academy",
        syllabus_focus: "Greenhouse gas emissions, thermodynamic efficiency, energy policy"
      }
    ],
    free_starter_course: {
      title: "Energy Within Environmental Constraints (Harvard Online)",
      provider: "edX / Harvard",
      url: "https://www.edx.org/course/energy-within-environmental-constraints"
    }
  },

  // 13. MBBS / B.Sc in Medical & Life Sciences
  {
    id: "mbbs_health",
    degree_type: "MBBS / Allied Health",
    branch_name: "Clinical Medicine & Biomedical Sciences (MBBS / B.Sc)",
    category: "Medical & Healthcare",
    duration_years: 5,
    recommended_streams: ["Science (PCB)", "Science with Biology"],
    matching_interests: ["Biology & Medicine", "Biotechnology & Life Sciences", "Chemistry & Nanotechnology"],
    tagline: "The premier clinical medical qualification for diagnosing diseases, performing surgical procedures, and saving human lives.",
    overview: "Covers human anatomy, physiology, clinical biochemistry, pharmacology, pathology, and hospital rotations. Trains students into registered doctors and biomedical research clinicians.",
    why_fits_interests: "Directly matches your passion for biology, human anatomy, medical diagnostics, and clinical patient healthcare.",
    core_college_subjects: [
      "Human Anatomy & Histology",
      "Physiology & Pathophysiology",
      "Medical Biochemistry & Genetics",
      "Pharmacology & Therapeutics",
      "Microbiology & Immunology",
      "General Medicine & Clinical Surgery"
    ],
    emerging_specializations: [
      "Genomic Medicine & Gene Therapy",
      "Robotic & Minimally Invasive Surgery",
      "Preventive & Precision Health Informatics"
    ],
    top_career_outcomes: [
      { title: "Resident Medical Doctor", avg_starting_salary: "$75,000 - $110,000", growth_outlook: "Very High" },
      { title: "Clinical Research Specialist", avg_starting_salary: "$82,000 - $120,000", growth_outlook: "Very High" },
      { title: "Biomedical Physician", avg_starting_salary: "$90,000 - $135,000", growth_outlook: "Very High" }
    ],
    entrance_exams: ["NEET-UG", "MCAT", "State Medical Entrance Exams", "UKCAT / BMAT"],
    free_youtube_foundations: [
      {
        title: "CrashCourse Anatomy & Physiology - Complete Series",
        channel: "CrashCourse",
        duration: "47 Video Crash Course",
        youtube_url: "https://www.youtube.com/playlist?list=PL8dPuuaLjXtOAKed_MxxWBNaPno5h3Zs8",
        syllabus_focus: "Integumentary, nervous, cardiovascular, digestive, immune systems"
      },
      {
        title: "Human Anatomy Lectures - Dr. James Pickering",
        channel: "University of Leeds",
        duration: "Core Lectures",
        youtube_url: "https://www.youtube.com/results?search_query=human+anatomy+leeds+university+lectures",
        syllabus_focus: "Gross anatomy, muscular system, skeletal histology, organ systems"
      }
    ],
    free_starter_course: {
      title: "Anatomy of the Human Body (edX / Michigan)",
      provider: "University of Michigan / edX",
      url: "https://www.edx.org/course/anatomy-musculoskeletal-and-integumentary-systems"
    }
  }
];

export interface DegreeCollege {
  name: string;
  location: string;
  nirf_tier: string;
  avg_package: string;
}

export interface BachelorDegree {
  id: string;
  degree_type: string;
  full_title: string;
  category: "Engineering & Technology" | "Design & Creative Media" | "Pure & Applied Sciences" | "Business & Management" | "Medical & Healthcare" | "Law & Humanities";
  duration_years: number;
  eligible_streams: string[];
  key_focus: string;
  matching_interests: string[];
  description: string;
  branch_ids: string[];
  top_colleges?: DegreeCollege[];
  admission_process?: string;
  eligibility_criteria?: string;
  career_horizons?: string[];
}

export const BACHELOR_DEGREES_DATABASE: BachelorDegree[] = [
  {
    id: "deg_btech",
    degree_type: "B.Tech / B.E.",
    full_title: "Bachelor of Technology / Engineering",
    category: "Engineering & Technology",
    duration_years: 4,
    eligible_streams: ["Science (PCM)"],
    key_focus: "Software Engineering, Artificial Intelligence, Robotics, Automation, Electronics & Clean Energy Systems",
    matching_interests: ["Coding & Software", "Mathematics & Logic", "Artificial Intelligence & Robotics", "Physics & Astronomy", "Electronics & Circuit Hardware", "Environmental & Clean Energy"],
    description: "The premier 4-year undergraduate professional technical degree designed for building modern software systems, autonomous hardware, robotics, and cloud computing infrastructure.",
    branch_ids: ["btech_cse", "btech_aiml", "btech_robotics", "btech_ece", "btech_cleanenergy"],
    top_colleges: [
      { name: "Indian Institute of Technology (IIT Bombay / Delhi / Madras)", location: "Mumbai / Delhi / Chennai", nirf_tier: "Tier 1 - NIRF Rank 1-3", avg_package: "$28,000 - $45,000 / ₹21 - 32 LPA" },
      { name: "BITS Pilani (Pilani, Goa & Hyderabad)", location: "Pilani, Rajasthan", nirf_tier: "Tier 1 Private", avg_package: "$22,000 - $35,000 / ₹18 - 28 LPA" },
      { name: "National Institute of Technology (NIT Trichy / Surathkal)", location: "Tiruchirappalli / Surathkal", nirf_tier: "Tier 1 NIT", avg_package: "$18,000 - $26,000 / ₹15 - 22 LPA" },
      { name: "IIIT Hyderabad (International Institute of IT)", location: "Hyderabad, Telangana", nirf_tier: "Top Computer Science Institute", avg_package: "$32,000 - $50,000 / ₹26 - 38 LPA" }
    ],
    admission_process: "Admission is conducted predominantly via national entrance examinations (JEE Main for NITs/IIITs, JEE Advanced for IITs, BITSAT for BITS Pilani, and state CETs). Counselling happens via JoSAA / CSAB.",
    eligibility_criteria: "10+2 with Physics and Mathematics as compulsory subjects, alongside Chemistry, Biotechnology, or Computer Science, with minimum 60-75% aggregate.",
    career_horizons: [
      "Software Development Engineer (SDE 1 / 2)",
      "Machine Learning & AI Engineer",
      "Cloud Architect & Distributed Systems Engineer",
      "Robotics & Automation Specialist",
      "Hardware / VLSI Chip Design Engineer"
    ]
  },
  {
    id: "deg_mbbs",
    degree_type: "MBBS / Clinical Medicine",
    full_title: "Bachelor of Medicine & Clinical Sciences",
    category: "Medical & Healthcare",
    duration_years: 5.5,
    eligible_streams: ["Science (PCB)"],
    key_focus: "Human Anatomy, Clinical Diagnostics, Pathology, Pharmacology & Hospital Medicine",
    matching_interests: ["Biology & Medicine", "Biotechnology & Life Sciences", "Chemistry & Pharmacology", "Healthcare & Clinical Diagnostics", "Ecology & Wildlife Conservation"],
    description: "The definitive medical education path leading to professional licensure as a physician, surgeon, clinical researcher, or healthcare innovator.",
    branch_ids: ["mbbs_health", "btech_biotech"],
    top_colleges: [
      { name: "All India Institute of Medical Sciences (AIIMS New Delhi)", location: "New Delhi", nirf_tier: "NIRF Rank 1 Medical", avg_package: "Clinical Residency / ₹15 - 24 LPA" },
      { name: "Christian Medical College (CMC Vellore)", location: "Vellore, Tamil Nadu", nirf_tier: "Tier 1 Medical", avg_package: "Residency / ₹12 - 18 LPA" },
      { name: "King George's Medical University (KGMU)", location: "Lucknow, Uttar Pradesh", nirf_tier: "Top State Medical", avg_package: "Hospital Practice / ₹12 - 16 LPA" },
      { name: "Armed Forces Medical College (AFMC)", location: "Pune, Maharashtra", nirf_tier: "Defence Medical Premier", avg_package: "Commissioned Medical Officer" }
    ],
    admission_process: "Single unified national entrance exam: NEET UG (National Eligibility cum Entrance Test). Centralized counselling via MCC (Medical Counselling Committee) and State Medical Directorates.",
    eligibility_criteria: "10+2 with Physics, Chemistry, Biology/Biotechnology, and English with minimum 50% aggregate for general category.",
    career_horizons: [
      "Resident Physician / Medical Officer",
      "Specialist Surgeon / Clinician (post MD/MS)",
      "Biomedical Research Scientist",
      "Hospital Administrator & Health Director",
      "Public Health Epidemiologist"
    ]
  },
  {
    id: "deg_bba",
    degree_type: "B.B.A.",
    full_title: "Bachelor of Business Administration (FinTech & Analytics)",
    category: "Business & Management",
    duration_years: 3,
    eligible_streams: ["Commerce with Math", "Any Stream"],
    key_focus: "FinTech, Financial Analytics, Venture Capital, Corporate Strategy & Quantitative Markets",
    matching_interests: ["Business & Finance", "Economics & Market Trends", "Mathematics & Applied Statistics", "Accounting, Taxation & Audit", "Entrepreneurship & Business Strategy"],
    description: "The core undergraduate business qualification preparing future investment analysts, FinTech leaders, and product managers with deep financial acumen.",
    branch_ids: ["bba_fintech", "bcom_accounting"],
    top_colleges: [
      { name: "IIM Indore (IPMAT 5-Year Integrated IPM)", location: "Indore, Madhya Pradesh", nirf_tier: "Tier 1 Management", avg_package: "$24,000 - $38,000 / ₹20 - 30 LPA" },
      { name: "Shaheed Sukhdev College of Business Studies (SSCBS, DU)", location: "New Delhi", nirf_tier: "Top DU Management College", avg_package: "$15,000 - $22,000 / ₹12 - 18 LPA" },
      { name: "NMIMS Anil Surendra Modi School of Commerce", location: "Mumbai, Maharashtra", nirf_tier: "Top Private Business School", avg_package: "$10,000 - $16,000 / ₹8 - 14 LPA" },
      { name: "Christ University (School of Business and Management)", location: "Bengaluru, Karnataka", nirf_tier: "Premier Private University", avg_package: "$8,000 - $14,000 / ₹7 - 12 LPA" }
    ],
    admission_process: "Conducted through CUET UG (Central Universities), IPMAT (for IIM IPM programs), NPAT (NMIMS), or university-specific aptitude tests.",
    eligibility_criteria: "10+2 from any recognized board with minimum 50-60% marks. Mathematics or Business Mathematics preferred for quantitative programs.",
    career_horizons: [
      "FinTech Product Analyst",
      "Investment Banking Analyst",
      "Management Consultant",
      "Corporate Financial Strategist",
      "Startup Founder / Venture Associate"
    ]
  },
  {
    id: "deg_bcom",
    degree_type: "B.Com (Hons)",
    full_title: "Bachelor of Commerce (Honours in Finance & Accounts)",
    category: "Business & Management",
    duration_years: 3,
    eligible_streams: ["Commerce with Math", "Commerce without Math"],
    key_focus: "Financial Accounting, Corporate Tax Law, Statutory Auditing, Cost Management & Financial Governance",
    matching_interests: ["Accounting, Taxation & Audit", "Business & Finance", "Economics & Market Trends", "Mathematics & Applied Statistics"],
    description: "The gold standard undergraduate commerce qualification covering corporate tax laws, forensic accounting, statutory audits, and financial reporting standards.",
    branch_ids: ["bcom_accounting", "bba_fintech"],
    top_colleges: [
      { name: "Shri Ram College of Commerce (SRCC, Delhi University)", location: "New Delhi", nirf_tier: "NIRF Rank 1 Commerce", avg_package: "$16,000 - $25,000 / ₹14 - 22 LPA" },
      { name: "Loyola College (Autonomous)", location: "Chennai, Tamil Nadu", nirf_tier: "Tier 1 Arts & Commerce", avg_package: "$8,000 - $14,000 / ₹7 - 12 LPA" },
      { name: "St. Xavier's College", location: "Kolkata, West Bengal", nirf_tier: "Heritage Premier College", avg_package: "$8,000 - $15,000 / ₹7 - 13 LPA" },
      { name: "Lady Shri Ram College for Women (LSR)", location: "New Delhi", nirf_tier: "Top DU Women's College", avg_package: "$12,000 - $20,000 / ₹10 - 18 LPA" }
    ],
    admission_process: "Through CUET UG (Common University Entrance Test) scores for central universities, or merit/entrance for state and autonomous colleges.",
    eligibility_criteria: "10+2 with Commerce, Accountancy, or Mathematics, with minimum 55-60% aggregate.",
    career_horizons: [
      "Chartered Accountant / Certified Public Accountant (CA/CPA pathway)",
      "Taxation & Audit Consultant (Big 4 Advisory)",
      "Risk & Compliance Analyst",
      "Corporate Controller & Treasurer",
      "Equity Research Analyst"
    ]
  },
  {
    id: "deg_ballb",
    degree_type: "5-Year B.A. LL.B",
    full_title: "5-Year Integrated Bachelor of Arts & Law",
    category: "Law & Humanities",
    duration_years: 5,
    eligible_streams: ["Arts / Humanities", "Any Stream"],
    key_focus: "Corporate Law, Cyber Law, AI Ethics, Constitutional Justice & Intellectual Property",
    matching_interests: ["Law, Debate & Governance", "Psychology & Human Behavior", "Media, Writing & Journalism", "Sociology & International Relations"],
    description: "A 5-year integrated dual degree qualifying students directly to practice corporate, cyber, and constitutional law while shaping global digital technology policies.",
    branch_ids: ["ballb_cyberlaw"],
    top_colleges: [
      { name: "National Law School of India University (NLSIU)", location: "Bengaluru, Karnataka", nirf_tier: "NIRF Rank 1 Law", avg_package: "$20,000 - $32,000 / ₹17 - 26 LPA" },
      { name: "NALSAR University of Law", location: "Hyderabad, Telangana", nirf_tier: "Tier 1 NLU", avg_package: "$16,000 - $26,000 / ₹14 - 22 LPA" },
      { name: "The West Bengal National University of Juridical Sciences (WBNUJS)", location: "Kolkata, West Bengal", nirf_tier: "Tier 1 NLU", avg_package: "$15,000 - $24,000 / ₹13 - 20 LPA" },
      { name: "National Law University Delhi (NLU Delhi)", location: "New Delhi", nirf_tier: "Top Autonomous NLU", avg_package: "$18,000 - $28,000 / ₹15 - 24 LPA" }
    ],
    admission_process: "Through CLAT UG (Common Law Admission Test) for the 24 Consortium NLUs, and AILET for NLU Delhi.",
    eligibility_criteria: "10+2 in any stream (Arts, Commerce, Science) with minimum 45% aggregate (40% for reserved categories).",
    career_horizons: [
      "Corporate Legal Counsel / Associate (Tier 1 Law Firms)",
      "Cyber Law & AI Policy Specialist",
      "Litigation Advocate / Public Prosecutor",
      "Judicial Services Magistrate",
      "International Arbitrator & IP Consultant"
    ]
  },
  {
    id: "deg_bdes",
    degree_type: "B.Des",
    full_title: "Bachelor of Design (UI/UX & Interactive Media)",
    category: "Design & Creative Media",
    duration_years: 4,
    eligible_streams: ["Arts / Humanities", "Science (PCM)", "Any Stream"],
    key_focus: "UI/UX Design, Interaction Architecture, 3D Game Design, Spatial Computing & Product Innovation",
    matching_interests: ["UI/UX & Visual Design", "Media, Writing & Journalism", "Psychology & Human Behavior"],
    description: "A prestigious creative and technical design degree centered on user experience, digital product prototyping, visual communication, and 3D virtual environments.",
    branch_ids: ["bdes_uiux", "bdes_gamedev"],
    top_colleges: [
      { name: "National Institute of Design (NID Ahmedabad / Bengaluru)", location: "Ahmedabad / Bengaluru", nirf_tier: "Institute of National Importance", avg_package: "$18,000 - $30,000 / ₹15 - 26 LPA" },
      { name: "IDC School of Design, IIT Bombay", location: "Mumbai, Maharashtra", nirf_tier: "Tier 1 Design at IIT", avg_package: "$22,000 - $36,000 / ₹18 - 30 LPA" },
      { name: "Department of Design, IIT Delhi", location: "New Delhi", nirf_tier: "Premier IIT Design Wing", avg_package: "$20,000 - $32,000 / ₹16 - 28 LPA" },
      { name: "Srishti Manipal Institute of Art, Design & Technology", location: "Bengaluru, Karnataka", nirf_tier: "Top Creative Design School", avg_package: "$10,000 - $18,000 / ₹8 - 15 LPA" }
    ],
    admission_process: "Conducted via UCEED (Undergraduate Common Entrance Examination for Design by IIT Bombay) and NID DAT (Design Aptitude Test Prelims + Mains studio test).",
    eligibility_criteria: "10+2 in any stream (Science, Commerce, Arts) with creative aptitude, sketching, visual reasoning, and analytical problem-solving skills.",
    career_horizons: [
      "Product / UI/UX Design Lead (Tech & SaaS companies)",
      "Design Systems & Interaction Architect",
      "3D Game Artist & Virtual Reality Experience Designer",
      "Creative Director & Brand Strategist",
      "User Researcher & Usability Specialist"
    ]
  },
  {
    id: "deg_bsc",
    degree_type: "B.Sc (Hons)",
    full_title: "Bachelor of Science (Data & Applied Mathematics)",
    category: "Pure & Applied Sciences",
    duration_years: 3,
    eligible_streams: ["Science (PCM)"],
    key_focus: "Data Science, Applied Mathematics, Computational Statistics, Machine Learning Systems",
    matching_interests: ["Mathematics & Logic", "Coding & Software", "Physics & Astronomy"],
    description: "Rigorous scientific investigation and applied mathematical foundations bridging pure analytical theory with high-demand computing and algorithmic data science.",
    branch_ids: ["bsc_datascience"],
    top_colleges: [
      { name: "Chennai Mathematical Institute (CMI)", location: "Chennai, Tamil Nadu", nirf_tier: "Top Pure Mathematics & CS", avg_package: "$20,000 - $35,000 / ₹18 - 30 LPA" },
      { name: "Indian Statistical Institute (ISI Kolkata / Bengaluru)", location: "Kolkata / Bengaluru", nirf_tier: "Premier Statistics Institute", avg_package: "$22,000 - $38,000 / ₹20 - 32 LPA" },
      { name: "St. Stephen's College (Delhi University)", location: "New Delhi", nirf_tier: "Top Science College in DU", avg_package: "$12,000 - $20,000 / ₹10 - 18 LPA" },
      { name: "IISc Bengaluru (BS Research Program)", location: "Bengaluru, Karnataka", nirf_tier: "NIRF Rank 1 University", avg_package: "Research Fellowship / Top Tech R&D" }
    ],
    admission_process: "Through CUET UG, CMI Entrance Exam, ISI Entrance Test, or JEE Advanced scores for IISc.",
    eligibility_criteria: "10+2 with Mathematics and Physics compulsory, minimum 60% aggregate.",
    career_horizons: [
      "Quantitative Research Analyst",
      "Data Scientist & Statistical Modeler",
      "Machine Learning Algorithms Developer",
      "Actuarial Scientist",
      "Theoretical Computer Science Researcher"
    ]
  },
  {
    id: "deg_ba",
    degree_type: "B.A. (Hons)",
    full_title: "Bachelor of Arts (Psychology & Behavioral Science)",
    category: "Law & Humanities",
    duration_years: 3,
    eligible_streams: ["Arts / Humanities", "Any Stream"],
    key_focus: "Cognitive Psychology, Neuropsychology, Behavioral Counseling, Organizational Behavior & Research Methods",
    matching_interests: ["Psychology & Human Behavior", "Sociology & International Relations", "Media, Writing & Journalism"],
    description: "In-depth undergraduate study of cognitive processes, developmental psychology, mental wellness assessment, human factors research, and organizational dynamics.",
    branch_ids: ["ba_psychology"],
    top_colleges: [
      { name: "Lady Shri Ram College for Women (LSR, DU)", location: "New Delhi", nirf_tier: "Top Psychology Dept in DU", avg_package: "$9,000 - $16,000 / ₹8 - 14 LPA" },
      { name: "St. Xavier's College (Autonomous)", location: "Mumbai, Maharashtra", nirf_tier: "Premier Arts College", avg_package: "$8,000 - $14,000 / ₹7 - 12 LPA" },
      { name: "Ashoka University", location: "Sonipat, Haryana", nirf_tier: "Premier Liberal Arts University", avg_package: "$12,000 - $20,000 / ₹10 - 18 LPA" },
      { name: "Christ University (Department of Psychology)", location: "Bengaluru, Karnataka", nirf_tier: "Top Applied Psychology Program", avg_package: "$7,000 - $12,000 / ₹6 - 10 LPA" }
    ],
    admission_process: "Through CUET UG (Central Universities) or university-specific admission aptitude and interview rounds.",
    eligibility_criteria: "10+2 in any stream with minimum 50-60% marks and strong reading comprehension.",
    career_horizons: [
      "Behavioral UX Researcher (Tech & Design)",
      "Organizational Development & HR Talent Strategist",
      "Clinical / Counseling Psychologist (post Master's/M.Phil)",
      "Mental Health Program Coordinator",
      "Consumer Behavior & Market Research Analyst"
    ]
  }
];

// Helper to look up a degree by ID
export function getDegreeById(degreeId: string): BachelorDegree | undefined {
  return BACHELOR_DEGREES_DATABASE.find(d => d.id === degreeId || d.degree_type.toLowerCase() === degreeId.toLowerCase());
}

// Helper to get all branches associated with a degree
export function getBranchesForDegree(degree: BachelorDegree): BachelorBranch[] {
  return BACHELOR_BRANCHES_DATABASE.filter(b => degree.branch_ids.includes(b.id));
}

// Smart finder that matches any degree query (ID, degree_type name, branch id, or career keyword)
export function findDegreeByQuery(query: string): { degree: BachelorDegree; defaultBranch?: BachelorBranch } | null {
  if (!query) return null;
  const qLower = query.toLowerCase().trim();

  // 1. Direct ID match on degree
  const directDegree = BACHELOR_DEGREES_DATABASE.find(d => d.id === qLower || d.id === `deg_${qLower}`);
  if (directDegree) {
    const branches = getBranchesForDegree(directDegree);
    return { degree: directDegree, defaultBranch: branches[0] };
  }

  // 2. Direct match on degree_type
  const typeMatch = BACHELOR_DEGREES_DATABASE.find(d => 
    d.degree_type.toLowerCase().includes(qLower) || qLower.includes(d.degree_type.toLowerCase())
  );
  if (typeMatch) {
    const branches = getBranchesForDegree(typeMatch);
    return { degree: typeMatch, defaultBranch: branches[0] };
  }

  // 3. Match on full_title
  const titleMatch = BACHELOR_DEGREES_DATABASE.find(d => 
    d.full_title.toLowerCase().includes(qLower) || qLower.includes(d.full_title.toLowerCase())
  );
  if (titleMatch) {
    const branches = getBranchesForDegree(titleMatch);
    return { degree: titleMatch, defaultBranch: branches[0] };
  }

  // 4. Branch ID match
  const branchMatch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === qLower || b.branch_name.toLowerCase().includes(qLower));
  if (branchMatch) {
    const parentDegree = BACHELOR_DEGREES_DATABASE.find(d => d.branch_ids.includes(branchMatch.id)) ||
      BACHELOR_DEGREES_DATABASE.find(d => d.degree_type.toLowerCase() === branchMatch.degree_type.toLowerCase()) ||
      BACHELOR_DEGREES_DATABASE[0];
    return { degree: parentDegree, defaultBranch: branchMatch };
  }

  // 5. Keyword match in key_focus or description
  const keywordMatch = BACHELOR_DEGREES_DATABASE.find(d => 
    d.key_focus.toLowerCase().includes(qLower) || d.description.toLowerCase().includes(qLower)
  );
  if (keywordMatch) {
    const branches = getBranchesForDegree(keywordMatch);
    return { degree: keywordMatch, defaultBranch: branches[0] };
  }

  return { degree: BACHELOR_DEGREES_DATABASE[0], defaultBranch: BACHELOR_BRANCHES_DATABASE[0] };
}

export interface DegreeMatchResult {
  degree: BachelorDegree;
  matchScore: number;
  matchingTags: string[];
  whyFits: string;
  branches: BachelorBranch[];
}

// Determines if a degree/branch is academically eligible for the student's 11th/12th stream
export function isStreamEligible(eligibleStreams: string[], preferredStream?: string): boolean {
  if (!preferredStream || preferredStream === 'All Streams') return true;
  const p = preferredStream.toLowerCase().trim();

  // Science (PCM) check
  if (p.includes('pcm')) {
    return eligibleStreams.some(s => {
      const sLower = s.toLowerCase();
      return sLower.includes('pcm') || sLower.includes('science with math');
    });
  }

  // Science (PCB) check
  if (p.includes('pcb') || p.includes('biology')) {
    return eligibleStreams.some(s => {
      const sLower = s.toLowerCase();
      return sLower.includes('pcb') || sLower.includes('biology');
    });
  }

  // Commerce with Math check
  if (p.includes('commerce')) {
    return eligibleStreams.some(s => {
      const sLower = s.toLowerCase();
      return sLower.includes('commerce');
    });
  }

  // Arts / Humanities check
  if (p.includes('art') || p.includes('humanities')) {
    return eligibleStreams.some(s => {
      const sLower = s.toLowerCase();
      return sLower.includes('art') || sLower.includes('humanities');
    });
  }

  return eligibleStreams.some(s => s.toLowerCase().includes(p));
}

// Function to rank Degrees based on user's interests and stream
export function rankDegreesForInterests(
  userInterests: string[],
  preferredStream?: string
): DegreeMatchResult[] {
  const normalizedUserInterests = userInterests.map(i => i.toLowerCase().trim());
  const hasStreamFilter = Boolean(preferredStream && preferredStream !== 'All Streams');

  const list = hasStreamFilter
    ? BACHELOR_DEGREES_DATABASE.filter(d => isStreamEligible(d.eligible_streams, preferredStream))
    : BACHELOR_DEGREES_DATABASE;

  return list.map(deg => {
    // Find all matching interest tags
    const matchingTags: string[] = [];
    deg.matching_interests.forEach(tag => {
      const tagLower = tag.toLowerCase();
      const matched = normalizedUserInterests.some(ui => 
        tagLower.includes(ui) || ui.includes(tagLower)
      );
      if (matched && !matchingTags.includes(tag)) {
        matchingTags.push(tag);
      }
    });

    // Score calculation
    let score = normalizedUserInterests.length === 0 ? 88 : 72;
    if (matchingTags.length === 1) score = 88;
    else if (matchingTags.length === 2) score = 94;
    else if (matchingTags.length >= 3) score = 98;

    // Get branches under this degree filtered by stream
    const branches = BACHELOR_BRANCHES_DATABASE.filter(b => {
      const matchesDegree = deg.branch_ids.includes(b.id) || b.degree_type.toLowerCase().includes(deg.degree_type.toLowerCase().slice(0, 4));
      if (!matchesDegree) return false;
      if (hasStreamFilter) {
        return isStreamEligible(b.recommended_streams, preferredStream);
      }
      return true;
    });

    let whyFits = `Matches your enthusiasm for ${matchingTags.slice(0, 2).join(' & ')}. Provides industry-recognized credentials for these domains.`;
    if (matchingTags.length === 0) {
      if (hasStreamFilter) {
        whyFits = `Directly aligned with your selected ${preferredStream} high school academic stream.`;
      } else {
        whyFits = `Broad undergraduate foundational option to explore multiple disciplines.`;
      }
    }

    return {
      degree: deg,
      matchScore: score,
      matchingTags,
      whyFits,
      branches
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
}

// Helper calculation to score and rank Bachelor branches for a student's selected interests
export function rankBachelorBranchesForInterests(
  userInterests: string[],
  preferredStream?: string,
  degreeFilter?: string
): { branch: BachelorBranch; matchScore: number; matchingTags: string[] }[] {
  const normalizedUserInterests = userInterests.map(i => i.toLowerCase().trim());
  const hasStreamFilter = Boolean(preferredStream && preferredStream !== 'All Streams');

  let branchesList = BACHELOR_BRANCHES_DATABASE;
  if (hasStreamFilter) {
    branchesList = branchesList.filter(b => isStreamEligible(b.recommended_streams, preferredStream));
  }
  if (degreeFilter && degreeFilter !== 'All') {
    branchesList = branchesList.filter(b => 
      b.degree_type.toLowerCase().includes(degreeFilter.toLowerCase()) ||
      b.category.toLowerCase().includes(degreeFilter.toLowerCase())
    );
  }

  return branchesList.map(branch => {
    // Check matching interest tags
    const matchingTags: string[] = [];
    branch.matching_interests.forEach(tag => {
      const tagLower = tag.toLowerCase();
      const matched = normalizedUserInterests.some(ui => 
        tagLower.includes(ui) || ui.includes(tagLower)
      );
      if (matched && !matchingTags.includes(tag)) {
        matchingTags.push(tag);
      }
    });

    // Match score calculation
    let baseScore = normalizedUserInterests.length === 0 ? 85 : 72;
    if (matchingTags.length === 1) baseScore = 88;
    else if (matchingTags.length === 2) baseScore = 94;
    else if (matchingTags.length >= 3) baseScore = 98;

    return {
      branch,
      matchScore: baseScore,
      matchingTags
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
}

export interface CareerDegreeBranchRecommendation {
  career_title: string;
  recommended_degree: string;
  recommended_degree_full: string;
  degree_duration: string;
  recommended_branch: BachelorBranch;
  alternative_branches: {
    degree_type: string;
    branch_name: string;
    reason: string;
  }[];
  stream_prerequisite: string;
  entrance_exams: string[];
  why_this_degree_fits_career: string;
  core_college_subjects: string[];
  free_youtube_foundations: {
    title: string;
    channel: string;
    duration: string;
    youtube_url: string;
    syllabus_focus: string;
  }[];
}

export interface InterestDegreeBranchRecommendation {
  primaryDegree: BachelorDegree;
  degreeMatchScore: number;
  whyDegreeFits: string;
  alternativeDegrees: { degree: BachelorDegree; matchScore: number; whyFits: string }[];
  primaryBranch: BachelorBranch;
  branchMatchScore: number;
  alternativeBranches: { branch: BachelorBranch; matchScore: number }[];
  streamEligibility: string;
  entranceExams: string[];
  coreCollegeSubjects: string[];
  careerHorizons: { title: string; avg_starting_salary: string }[];
  freeYoutubeFoundations: {
    title: string;
    channel: string;
    duration: string;
    youtube_url: string;
    syllabus_focus: string;
  }[];
}

// Generates direct Degree and Branch recommendations based on selected school interests and/or stream
export function getRecommendationForInterests(
  userInterests: string[],
  preferredStream?: string
): InterestDegreeBranchRecommendation | null {
  const hasInterests = Boolean(userInterests && userInterests.length > 0);
  const hasStream = Boolean(preferredStream && preferredStream !== 'All Streams');

  // If neither interests nor a stream filter is active, wait for student selection
  if (!hasInterests && !hasStream) {
    return null;
  }

  // Derive relevant school interests if user picked a stream, and filter out any incompatible interests
  let effectiveInterests = userInterests ? [...userInterests] : [];
  if (hasStream && preferredStream && STREAM_PRESETS[preferredStream]) {
    const validStreamOptions = getInterestsForStream(preferredStream).map(i => i.label.toLowerCase());
    effectiveInterests = effectiveInterests.filter(i => validStreamOptions.includes(i.toLowerCase()));
    if (effectiveInterests.length === 0) {
      effectiveInterests = [...STREAM_PRESETS[preferredStream].primaryInterests];
    }
  }

  const rankedDegrees = rankDegreesForInterests(effectiveInterests, preferredStream);
  const rankedBranches = rankBachelorBranchesForInterests(effectiveInterests, preferredStream);

  if (rankedDegrees.length === 0 || rankedBranches.length === 0) {
    return null;
  }

  const primaryDeg = rankedDegrees[0];
  const primaryBr = rankedBranches[0];

  const altDegrees = rankedDegrees.slice(1, 4).map(d => ({
    degree: d.degree,
    matchScore: d.matchScore,
    whyFits: d.whyFits
  }));

  const altBranches = rankedBranches.slice(1, 4).map(b => ({
    branch: b.branch,
    matchScore: b.matchScore
  }));

  return {
    primaryDegree: primaryDeg.degree,
    degreeMatchScore: primaryDeg.matchScore,
    whyDegreeFits: primaryDeg.whyFits,
    alternativeDegrees: altDegrees,
    primaryBranch: primaryBr.branch,
    branchMatchScore: primaryBr.matchScore,
    alternativeBranches: altBranches,
    streamEligibility: primaryBr.branch.recommended_streams.join(' / '),
    entranceExams: primaryBr.branch.entrance_exams,
    coreCollegeSubjects: primaryBr.branch.core_college_subjects,
    careerHorizons: primaryBr.branch.top_career_outcomes,
    freeYoutubeFoundations: primaryBr.branch.free_youtube_foundations
  };
}

// Maps any career to its recommended Bachelor Degree and specialized Branch
export function getDegreeAndBranchRecommendationForCareer(
  careerTitle: string,
  userInterests: string[] = []
): CareerDegreeBranchRecommendation {
  const titleLower = careerTitle.toLowerCase();

  // Find direct or keyword branch match
  let matchedBranch: BachelorBranch | undefined;

  if (titleLower.includes('software') || titleLower.includes('full stack') || titleLower.includes('web') || titleLower.includes('cloud')) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'btech_cse');
  } else if (titleLower.includes('ai') || titleLower.includes('machine learning') || titleLower.includes('nlp') || titleLower.includes('deep learning')) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'btech_aiml');
  } else if (titleLower.includes('ux') || titleLower.includes('ui') || titleLower.includes('product designer') || titleLower.includes('designer')) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'bdes_uiux');
  } else if (titleLower.includes('data scientist') || titleLower.includes('data science') || titleLower.includes('statistician')) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'bsc_datascience') || BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'btech_aiml');
  } else if (titleLower.includes('data analyst') || titleLower.includes('analytics') || titleLower.includes('business intelligence')) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'bsc_datascience');
  } else if (titleLower.includes('embedded') || titleLower.includes('iot') || titleLower.includes('hardware') || titleLower.includes('vlsi') || titleLower.includes('telecom') || titleLower.includes('circuit')) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'btech_ece');
  } else if (titleLower.includes('robot') || titleLower.includes('mechatronics') || titleLower.includes('drone')) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'btech_robotics');
  } else if (titleLower.includes('doctor') || titleLower.includes('physician') || titleLower.includes('clinical') || titleLower.includes('medicine') || titleLower.includes('surgeon')) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'mbbs_health');
  } else if (titleLower.includes('bio') || titleLower.includes('genetics') || titleLower.includes('pharma') || titleLower.includes('genomics')) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'btech_biotech') || BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'mbbs_health');
  } else if (titleLower.includes('accountant') || titleLower.includes('tax') || titleLower.includes('audit') || titleLower.includes('chartered')) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'bcom_accounting') || BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'bba_fintech');
  } else if (titleLower.includes('finance') || titleLower.includes('fintech') || titleLower.includes('banker') || titleLower.includes('investment') || titleLower.includes('equity') || titleLower.includes('business')) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'bba_fintech') || BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'bcom_accounting');
  } else if (titleLower.includes('law') || titleLower.includes('legal') || titleLower.includes('compliance') || titleLower.includes('advocate')) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'ballb_cyberlaw');
  } else if (titleLower.includes('game') || titleLower.includes('3d') || titleLower.includes('animation')) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'bdes_gamedev') || BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'bdes_uiux');
  } else if (titleLower.includes('psych') || titleLower.includes('behavior') || titleLower.includes('mental') || titleLower.includes('counselor')) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'ba_psychology');
  } else if (titleLower.includes('energy') || titleLower.includes('clean') || titleLower.includes('solar') || titleLower.includes('environmental')) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => b.id === 'btech_cleanenergy');
  }

  // Fallback: search branches where top_career_outcomes matches
  if (!matchedBranch) {
    matchedBranch = BACHELOR_BRANCHES_DATABASE.find(b => 
      b.top_career_outcomes.some(co => co.title.toLowerCase().includes(titleLower) || titleLower.includes(co.title.toLowerCase()))
    );
  }

  // Fallback 2: search by interest rank
  if (!matchedBranch) {
    const ranked = rankBachelorBranchesForInterests(userInterests);
    matchedBranch = ranked[0]?.branch || BACHELOR_BRANCHES_DATABASE[0];
  }

  // Determine full degree name
  let degreeFull = "Bachelor of Technology (B.Tech / B.E.)";
  if (matchedBranch.degree_type.includes('B.Des')) {
    degreeFull = "Bachelor of Design (B.Des - 4 Years)";
  } else if (matchedBranch.degree_type.includes('B.Sc')) {
    degreeFull = "Bachelor of Science (B.Sc Hons - 3/4 Years)";
  } else if (matchedBranch.degree_type.includes('B.B.A')) {
    degreeFull = "Bachelor of Business Administration (B.B.A. - 3/4 Years)";
  } else if (matchedBranch.degree_type.includes('LL.B')) {
    degreeFull = "Bachelor of Arts & Bachelor of Laws (5-Year Integrated B.A. LL.B)";
  } else if (matchedBranch.degree_type.includes('MBBS')) {
    degreeFull = "Bachelor of Medicine, Bachelor of Surgery (MBBS - 5.5 Years)";
  }

  // Determine alternatives
  const alternatives: { degree_type: string; branch_name: string; reason: string }[] = [];
  const otherBranches = BACHELOR_BRANCHES_DATABASE.filter(b => b.id !== matchedBranch!.id);

  if (matchedBranch.id === 'btech_cse') {
    alternatives.push(
      { degree_type: "B.Tech", branch_name: "Artificial Intelligence & Data Engineering", reason: "Specializes directly in deep learning and modern automated agents." },
      { degree_type: "B.Sc (Hons)", branch_name: "Computer Science & Mathematics", reason: "3-year high-theoretical foundation with fast entry into software." }
    );
  } else if (matchedBranch.id === 'btech_aiml') {
    alternatives.push(
      { degree_type: "B.Tech", branch_name: "Computer Science & Engineering (CSE)", reason: "Broadest computing degree, keeping full-stack and systems engineering open." },
      { degree_type: "B.Sc (Hons)", branch_name: "Data Science & Applied Mathematics", reason: "Intensive statistical focus for algorithmic research." }
    );
  } else if (matchedBranch.id === 'bdes_uiux') {
    alternatives.push(
      { degree_type: "B.A. (Hons)", branch_name: "Behavioral Psychology & Cognitive Science", reason: "Deepens understanding of human cognition and user behavior research." },
      { degree_type: "B.Des", branch_name: "Game Design & Interactive Digital Media", reason: "Expands into 3D spatial interfaces and game mechanics." }
    );
  } else if (matchedBranch.id === 'bsc_datascience') {
    alternatives.push(
      { degree_type: "B.Tech", branch_name: "Artificial Intelligence & Machine Learning", reason: "4-year engineering credential with deeper hardware/MLOps training." },
      { degree_type: "B.Tech", branch_name: "Computer Science & Engineering (CSE)", reason: "Comprehensive software engineering foundation with data infrastructure focus." }
    );
  } else {
    const related = otherBranches.slice(0, 2);
    related.forEach(r => {
      alternatives.push({
        degree_type: r.degree_type,
        branch_name: r.branch_name,
        reason: r.tagline
      });
    });
  }

  return {
    career_title: careerTitle,
    recommended_degree: matchedBranch.degree_type,
    recommended_degree_full: degreeFull,
    degree_duration: `${matchedBranch.duration_years} Years`,
    recommended_branch: matchedBranch,
    alternative_branches: alternatives,
    stream_prerequisite: matchedBranch.recommended_streams.join(' / '),
    entrance_exams: matchedBranch.entrance_exams,
    why_this_degree_fits_career: `To succeed as a ${careerTitle}, this degree provides the accredited academic qualifications, university lab training, and direct campus placement opportunities mandated by leading employers.`,
    core_college_subjects: matchedBranch.core_college_subjects,
    free_youtube_foundations: matchedBranch.free_youtube_foundations
  };
}

export interface StudentCareer {
  id: string;
  title: string;
  category: string;
  icon: string;
  defaultInterests: string[];
  suitableStreams: string[];
  tagline: string;
  avg_starting_salary: string;
}

export interface StudentRankedCareer extends StudentCareer {
  matchScore: number;
  matchingTags: string[];
}

export const STUDENT_CAREERS_DATABASE: StudentCareer[] = [
  // Science (PCM) - Strictly Software, AI, Robotics, Hardware, Clean Energy
  {
    id: 'swe',
    title: 'Software Engineer',
    category: 'Software & Cloud',
    icon: '💻',
    defaultInterests: ['Coding & Software', 'Mathematics & Logic'],
    suitableStreams: ['Science (PCM)'],
    tagline: 'Architect scalable web apps, cloud engines, and computational algorithms.',
    avg_starting_salary: '$95,000 - $130,000'
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning Engineer',
    category: 'AI & Robotics',
    icon: '🤖',
    defaultInterests: ['Artificial Intelligence & Robotics', 'Coding & Software', 'Mathematics & Logic'],
    suitableStreams: ['Science (PCM)'],
    tagline: 'Develop predictive models, neural architectures, and autonomous AI systems.',
    avg_starting_salary: '$105,000 - $145,000'
  },
  {
    id: 'robotics',
    title: 'Robotics Engineer',
    category: 'Hardware & Automation',
    icon: '🦾',
    defaultInterests: ['Artificial Intelligence & Robotics', 'Physics & Astronomy', 'Coding & Software'],
    suitableStreams: ['Science (PCM)'],
    tagline: 'Build autonomous robotics, mechatronic arms, and industrial drones.',
    avg_starting_salary: '$90,000 - $125,000'
  },
  {
    id: 'embedded',
    title: 'Embedded Systems Engineer',
    category: 'Hardware & IoT',
    icon: '⚡',
    defaultInterests: ['Physics & Astronomy', 'Electronics & Circuit Hardware', 'Coding & Software'],
    suitableStreams: ['Science (PCM)'],
    tagline: 'Engineer semiconductor microcontrollers, VLSI circuits, and IoT devices.',
    avg_starting_salary: '$88,000 - $120,000'
  },
  {
    id: 'clean_energy',
    title: 'Clean Energy Systems Engineer',
    category: 'Clean Tech & Energy',
    icon: '🌱',
    defaultInterests: ['Environmental & Clean Energy', 'Physics & Astronomy', 'Mathematics & Logic'],
    suitableStreams: ['Science (PCM)'],
    tagline: 'Design smart solar power grids, wind turbines, and energy storage systems.',
    avg_starting_salary: '$85,000 - $115,000'
  },

  // Science (PCB) - Strictly Medicine, Life Sciences, Biotech, Healthcare
  {
    id: 'doctor',
    title: 'Physician / Medical Doctor',
    category: 'Medicine & Healthcare',
    icon: '🩺',
    defaultInterests: ['Biology & Medicine', 'Healthcare & Clinical Diagnostics', 'Chemistry & Pharmacology'],
    suitableStreams: ['Science (PCB)'],
    tagline: 'Provide direct patient care, hospital surgery, and disease diagnosis.',
    avg_starting_salary: '$120,000 - $210,000'
  },
  {
    id: 'biotech',
    title: 'Biomedical Scientist',
    category: 'Medicine & Life Sciences',
    icon: '🧬',
    defaultInterests: ['Biology & Medicine', 'Biotechnology & Life Sciences', 'Chemistry & Pharmacology'],
    suitableStreams: ['Science (PCB)'],
    tagline: 'Run clinical medical trials, pharmaceutical formulation, and diagnostic tests.',
    avg_starting_salary: '$85,000 - $120,000'
  },
  {
    id: 'geneticist',
    title: 'Genomics & Biotech Researcher',
    category: 'Genetics & Biotech',
    icon: '🔬',
    defaultInterests: ['Biotechnology & Life Sciences', 'Chemistry & Pharmacology', 'Biology & Medicine'],
    suitableStreams: ['Science (PCB)'],
    tagline: 'Decode human genomes, develop CRISPR therapies, and engineer mRNA vaccines.',
    avg_starting_salary: '$90,000 - $130,000'
  },

  // Commerce with Math - Strictly FinTech, Investment Banking, Chartered Accountancy, Economics
  {
    id: 'fintech',
    title: 'FinTech Specialist / Analyst',
    category: 'Business & Finance',
    icon: '💳',
    defaultInterests: ['Business & Finance', 'Mathematics & Applied Statistics', 'Economics & Market Trends'],
    suitableStreams: ['Commerce with Math'] ,
    tagline: 'Build digital banking rails, algorithmic trading bots, and blockchain models.',
    avg_starting_salary: '$88,000 - $125,000'
  },
  {
    id: 'investment_banker',
    title: 'Investment Banker / Equity Analyst',
    category: 'Banking & Finance',
    icon: '📈',
    defaultInterests: ['Business & Finance', 'Economics & Market Trends', 'Mathematics & Applied Statistics'],
    suitableStreams: ['Commerce with Math'],
    tagline: 'Advise enterprise acquisitions, venture funding, and stock valuation.',
    avg_starting_salary: '$100,000 - $150,000'
  },
  {
    id: 'chartered_accountant',
    title: 'Chartered Accountant (CA) / Auditor',
    category: 'Accounting & Audit',
    icon: '📑',
    defaultInterests: ['Accounting, Taxation & Audit', 'Business & Finance'],
    suitableStreams: ['Commerce with Math'],
    tagline: 'Lead statutory audits, corporate taxation compliance, and forensic accounting.',
    avg_starting_salary: '$82,000 - $118,000'
  },
  {
    id: 'econ_consultant',
    title: 'Economic Policy Consultant',
    category: 'Economics & Markets',
    icon: '🌐',
    defaultInterests: ['Economics & Market Trends', 'Mathematics & Applied Statistics'],
    suitableStreams: ['Commerce with Math'],
    tagline: 'Conduct econometrics forecasting, monetary policy, and market analysis.',
    avg_starting_salary: '$85,000 - $120,000'
  },

  // Arts / Humanities - Strictly Law, UX Design, Psychology, Journalism
  {
    id: 'lawyer',
    title: 'Corporate Lawyer / Legal Tech',
    category: 'Law & Governance',
    icon: '⚖️',
    defaultInterests: ['Law, Debate & Governance', 'Psychology & Human Behavior'],
    suitableStreams: ['Arts / Humanities'],
    tagline: 'Draft tech regulations, manage cyber corporate litigation, and protect IP.',
    avg_starting_salary: '$95,000 - $140,000'
  },
  {
    id: 'ux_designer',
    title: 'UX Designer / Product Designer',
    category: 'Design & Interaction',
    icon: '🎨',
    defaultInterests: ['UI/UX & Visual Design', 'Psychology & Human Behavior'],
    suitableStreams: ['Arts / Humanities'],
    tagline: 'Design user-centric app prototypes, wireframes, and design systems.',
    avg_starting_salary: '$85,000 - $120,000'
  },
  {
    id: 'psychologist',
    title: 'Clinical & Behavioral Psychologist',
    category: 'Psychology & Mental Health',
    icon: '🧠',
    defaultInterests: ['Psychology & Human Behavior', 'Sociology & International Relations'],
    suitableStreams: ['Arts / Humanities'],
    tagline: 'Analyze emotional cognition, counseling therapies, and behavioral science.',
    avg_starting_salary: '$80,000 - $115,000'
  },
  {
    id: 'journalist',
    title: 'Digital Journalist / Media Specialist',
    category: 'Media & Communications',
    icon: '📰',
    defaultInterests: ['Media, Writing & Journalism', 'Sociology & International Relations'],
    suitableStreams: ['Arts / Humanities'],
    tagline: 'Report investigative stories, podcast broadcasts, and editorial media.',
    avg_starting_salary: '$70,000 - $105,000'
  }
];

// Ranks student careers strictly by match score (highest match first)
export function rankCareersForStudent(
  userInterests: string[] = [],
  preferredStream?: string
): StudentRankedCareer[] {
  const userInterestsLower = userInterests.map(i => i.toLowerCase().trim());
  const hasStreamFilter = Boolean(preferredStream && preferredStream !== 'All Streams');

  const filtered = hasStreamFilter
    ? STUDENT_CAREERS_DATABASE.filter(c => 
        c.suitableStreams.some(s => s.toLowerCase() === preferredStream!.toLowerCase().trim())
      )
    : STUDENT_CAREERS_DATABASE;

  return filtered.map(c => {
    let score = 75;
    const matchingTags: string[] = [];
    c.defaultInterests.forEach(tag => {
      const tagLower = tag.toLowerCase();
      const matched = userInterestsLower.some(ui => 
        tagLower.includes(ui) || ui.includes(tagLower)
      );
      if (matched && !matchingTags.includes(tag)) {
        matchingTags.push(tag);
      }
    });

    if (userInterestsLower.length === 0) {
      score = 88;
    } else if (matchingTags.length >= 3) {
      score = 99;
    } else if (matchingTags.length === 2) {
      score = 95;
    } else if (matchingTags.length === 1) {
      score = 90;
    } else {
      score = 80;
    }

    return {
      ...c,
      matchScore: score,
      matchingTags
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
}

