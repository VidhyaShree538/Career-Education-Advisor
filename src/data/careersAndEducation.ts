import { RecommendedCareer, EducationProgram, FreeCourseResource } from '../types';

export const CAREERS_DATABASE: Record<string, RecommendedCareer> = {
  "Data Scientist": {
    career_id: "car_data_scientist",
    title: "Data Scientist",
    category: "Data & AI",
    required_skills: ["Python", "Data Analysis", "Machine Learning", "Statistics", "SQL"],
    riasec_tags: ["I", "C", "R"],
    min_education_level: "Bachelor's",
    salary_range: { low: 95000, high: 165000, currency: "USD" },
    growth_outlook: "High",
    description: "Extract insights from complex structured and unstructured data using predictive modeling, statistical analysis, and machine learning techniques."
  },
  "Software Engineer": {
    career_id: "car_software_engineer",
    title: "Software Engineer",
    category: "Software Engineering",
    required_skills: ["Java", "System Design", "Cloud Computing", "Algorithms", "Git"],
    riasec_tags: ["I", "R", "C"],
    min_education_level: "Bachelor's",
    salary_range: { low: 90000, high: 160000, currency: "USD" },
    growth_outlook: "High",
    description: "Design, build, scale, and maintain cloud software architecture, robust backends, and microservices."
  },
  "UX Designer": {
    career_id: "car_ux_designer",
    title: "UX Designer",
    category: "Design & Product",
    required_skills: ["Graphic Design", "UI/UX", "Adobe Creative Suite", "User Research", "Prototyping"],
    riasec_tags: ["A", "S", "I"],
    min_education_level: "Bachelor's",
    salary_range: { low: 75000, high: 135000, currency: "USD" },
    growth_outlook: "High",
    description: "Conduct user research, design wireframes and interactive prototypes, ensuring intuitive digital user experiences."
  },
  "AI Researcher": {
    career_id: "car_ai_researcher",
    title: "AI Researcher",
    category: "AI & Research",
    required_skills: ["Python", "Deep Learning", "Statistics", "PyTorch", "Algorithms"],
    riasec_tags: ["I", "A", "R"],
    min_education_level: "Master's",
    salary_range: { low: 110000, high: 210000, currency: "USD" },
    growth_outlook: "High",
    description: "Pioneer new neural network architectures, generative models, and advanced machine intelligence frameworks."
  },
  "Project Manager": {
    career_id: "car_project_manager",
    title: "Project Manager",
    category: "Business & Management",
    required_skills: ["Project Management", "Communication", "Agile", "Risk Analysis", "Negotiation"],
    riasec_tags: ["E", "S", "C"],
    min_education_level: "Bachelor's",
    salary_range: { low: 80000, high: 140000, currency: "USD" },
    growth_outlook: "Stable",
    description: "Lead cross-functional teams, manage timelines, allocate resources, and deliver complex technology initiatives."
  },
  "Embedded Systems Engineer": {
    career_id: "car_embedded_engineer",
    title: "Embedded Systems Engineer",
    category: "Hardware & IoT",
    required_skills: ["C++", "Embedded Systems", "IoT", "Microcontrollers", "Hardware Design"],
    riasec_tags: ["R", "I", "C"],
    min_education_level: "Bachelor's",
    salary_range: { low: 85000, high: 145000, currency: "USD" },
    growth_outlook: "Moderate",
    description: "Program firmware, microcontrollers, and hardware sensors for smart connected IoT devices and automotive systems."
  },
  "Data Analyst": {
    career_id: "car_data_analyst",
    title: "Data Analyst",
    category: "Data & AI",
    required_skills: ["SQL", "Data Warehousing", "ETL", "Excel", "Data Visualization"],
    riasec_tags: ["C", "I", "E"],
    min_education_level: "Bachelor's",
    salary_range: { low: 68000, high: 115000, currency: "USD" },
    growth_outlook: "High",
    description: "Transform business data into actionable dashboards, SQL reports, and strategic intelligence."
  },
  "Digital Marketer": {
    career_id: "car_digital_marketer",
    title: "Digital Marketer",
    category: "Marketing & Media",
    required_skills: ["Digital Marketing", "SEO", "Content Creation", "Social Media", "CRM"],
    riasec_tags: ["E", "A", "S"],
    min_education_level: "Bachelor's",
    salary_range: { low: 60000, high: 110000, currency: "USD" },
    growth_outlook: "Moderate",
    description: "Execute customer acquisition campaigns, optimize digital search traffic, and drive brand engagement."
  },
  "NLP Engineer": {
    career_id: "car_nlp_engineer",
    title: "NLP Engineer",
    category: "AI & Research",
    required_skills: ["Python", "Natural Language Processing", "Machine Learning", "Transformers", "Deep Learning"],
    riasec_tags: ["I", "A", "C"],
    min_education_level: "Master's",
    salary_range: { low: 105000, high: 185000, currency: "USD" },
    growth_outlook: "High",
    description: "Develop natural language understanding, sentiment analysis engines, and large language model systems."
  },
  "Financial Analyst": {
    career_id: "car_financial_analyst",
    title: "Financial Analyst",
    category: "Finance & Analytics",
    required_skills: ["Financial Analysis", "Excel", "Econometrics", "SQL", "Risk Assessment"],
    riasec_tags: ["C", "E", "I"],
    min_education_level: "Bachelor's",
    salary_range: { low: 72000, high: 130000, currency: "USD" },
    growth_outlook: "Stable",
    description: "Perform corporate financial valuation, economic forecasting, capital budgeting, and investment modeling."
  },
  "Research Scientist": {
    career_id: "car_research_scientist",
    title: "Research Scientist",
    category: "Academia & Biotech",
    required_skills: ["Research", "Statistical Analysis", "Python", "Experimental Design", "Data Modeling"],
    riasec_tags: ["I", "R", "A"],
    min_education_level: "Master's",
    salary_range: { low: 98000, high: 175000, currency: "USD" },
    growth_outlook: "High",
    description: "Conduct empirical scientific studies, statistical experiments, and publish innovative domain findings."
  },
  "Front-end Developer": {
    career_id: "car_frontend_developer",
    title: "Front-end Developer",
    category: "Software Engineering",
    required_skills: ["HTML", "CSS", "JavaScript", "React", "Responsive Design"],
    riasec_tags: ["A", "R", "I"],
    min_education_level: "High School / Associate's",
    salary_range: { low: 70000, high: 130000, currency: "USD" },
    growth_outlook: "High",
    description: "Build user-facing web applications with modern HTML, CSS, JavaScript, and interactive component libraries."
  },
  "Software Developer": {
    career_id: "car_software_developer",
    title: "Software Developer",
    category: "Software Engineering",
    required_skills: ["Java", "Algorithms", "Data Structures", "C#", "Git"],
    riasec_tags: ["I", "R", "C"],
    min_education_level: "Bachelor's",
    salary_range: { low: 82000, high: 145000, currency: "USD" },
    growth_outlook: "High",
    description: "Write clean code, construct object-oriented backend solutions, and troubleshoot technical systems."
  },
  "Machine Learning Engineer": {
    career_id: "car_ml_engineer",
    title: "Machine Learning Engineer",
    category: "Data & AI",
    required_skills: ["Machine Learning", "Big Data", "Python", "TensorFlow", "MLOps"],
    riasec_tags: ["I", "R", "C"],
    min_education_level: "Bachelor's",
    salary_range: { low: 105000, high: 180000, currency: "USD" },
    growth_outlook: "High",
    description: "Deploy machine learning pipelines to production, optimize training throughput, and manage automated inference."
  },
  "Marketing Manager": {
    career_id: "car_marketing_manager",
    title: "Marketing Manager",
    category: "Marketing & Media",
    required_skills: ["Marketing Strategy", "Digital Marketing", "CRM", "Brand Management", "Analytics"],
    riasec_tags: ["E", "S", "A"],
    min_education_level: "Bachelor's",
    salary_range: { low: 85000, high: 150000, currency: "USD" },
    growth_outlook: "Moderate",
    description: "Oversee market positioning, lead growth initiatives, direct marketing budgets, and analyze campaign ROI."
  },
  "Full Stack Developer": {
    career_id: "car_fullstack_developer",
    title: "Full Stack Developer",
    category: "Software Engineering",
    required_skills: ["JavaScript", "React", "Node.js", "SQL", "REST APIs"],
    riasec_tags: ["I", "A", "R"],
    min_education_level: "Bachelor's",
    salary_range: { low: 88000, high: 155000, currency: "USD" },
    growth_outlook: "High",
    description: "Engineer end-to-end applications spanning client-side user interfaces, server endpoints, and database persistent storage."
  },
  "AI Specialist": {
    career_id: "car_ai_specialist",
    title: "AI Specialist",
    category: "Data & AI",
    required_skills: ["Data Science", "Machine Learning", "Python", "AI Ethics", "Computer Vision"],
    riasec_tags: ["I", "E", "R"],
    min_education_level: "Master's",
    salary_range: { low: 100000, high: 175000, currency: "USD" },
    growth_outlook: "High",
    description: "Implement AI solutions for vertical industries such as healthcare, fintech, and smart manufacturing."
  },
  "Cybersecurity Analyst": {
    career_id: "car_cybersecurity_analyst",
    title: "Cybersecurity Analyst",
    category: "Security & IT",
    required_skills: ["Network Security", "Linux", "Python", "Incident Response", "Threat Analysis"],
    riasec_tags: ["C", "I", "R"],
    min_education_level: "Bachelor's",
    salary_range: { low: 80000, high: 140000, currency: "USD" },
    growth_outlook: "High",
    description: "Monitor network infrastructure, audit vulnerabilities, prevent unauthorized intrusions, and manage security incidents."
  },
  "Research Analyst": {
    career_id: "car_research_analyst",
    title: "Research Analyst",
    category: "Academia & Research",
    required_skills: ["Python", "Statistics", "Data Mining", "Quantitative Research", "Report Writing"],
    riasec_tags: ["I", "C", "S"],
    min_education_level: "Bachelor's",
    salary_range: { low: 65000, high: 110000, currency: "USD" },
    growth_outlook: "Stable",
    description: "Synthesize quantitative survey data, perform market intelligence studies, and deliver insightful briefings."
  },
  "DevOps Engineer": {
    career_id: "car_devops_engineer",
    title: "DevOps Engineer",
    category: "Infrastructure",
    required_skills: ["Cloud Computing", "DevOps", "Python", "Docker", "CI/CD"],
    riasec_tags: ["R", "C", "I"],
    min_education_level: "Bachelor's",
    salary_range: { low: 92000, high: 160000, currency: "USD" },
    growth_outlook: "High",
    description: "Automate build deployment pipelines, orchestrate containerized workloads, and ensure high platform availability."
  },
  "Graphic Designer": {
    career_id: "car_graphic_designer",
    title: "Graphic Designer",
    category: "Design & Product",
    required_skills: ["Content Creation", "Graphic Design", "Adobe Photoshop", "Adobe Illustrator", "Typography"],
    riasec_tags: ["A", "R", "E"],
    min_education_level: "Associate's / Bachelor's",
    salary_range: { low: 52000, high: 95000, currency: "USD" },
    growth_outlook: "Stable",
    description: "Craft visual assets, brand identity materials, digital marketing graphics, and creative layouts."
  },
  "Deep Learning Engineer": {
    career_id: "car_deep_learning_engineer",
    title: "Deep Learning Engineer",
    category: "AI & Research",
    required_skills: ["Python", "TensorFlow", "Deep Learning", "PyTorch", "Neural Networks"],
    riasec_tags: ["I", "R", "A"],
    min_education_level: "Master's",
    salary_range: { low: 115000, high: 200000, currency: "USD" },
    growth_outlook: "High",
    description: "Train complex multi-layer neural networks for computer vision, audio processing, and autonomous systems."
  },
  "Business Analyst": {
    career_id: "car_business_analyst",
    title: "Business Analyst",
    category: "Business & Management",
    required_skills: ["Business Analysis", "Excel", "SQL", "Requirement Gathering", "Process Modeling"],
    riasec_tags: ["E", "C", "I"],
    min_education_level: "Bachelor's",
    salary_range: { low: 70000, high: 120000, currency: "USD" },
    growth_outlook: "Stable",
    description: "Bridge business requirements with technology teams, define user stories, and evaluate operational efficiency."
  },
  "Backend Developer": {
    career_id: "car_backend_developer",
    title: "Backend Developer",
    category: "Software Engineering",
    required_skills: ["Java", "Spring", "Microservices", "SQL", "API Development"],
    riasec_tags: ["I", "R", "C"],
    min_education_level: "Bachelor's",
    salary_range: { low: 88000, high: 150000, currency: "USD" },
    growth_outlook: "High",
    description: "Engineer server-side database logic, transactional REST APIs, and scalable distributed application layers."
  },
  "Biostatistician": {
    career_id: "car_biostatistician",
    title: "Biostatistician",
    category: "Academia & Biotech",
    required_skills: ["Machine Learning", "R", "Python", "Clinical Trial Design", "Biostatistics"],
    riasec_tags: ["I", "C", "S"],
    min_education_level: "Master's",
    salary_range: { low: 90000, high: 155000, currency: "USD" },
    growth_outlook: "High",
    description: "Apply statistical modeling to biological data, clinical research studies, and medical healthcare outcomes."
  },
  "Data Engineer": {
    career_id: "car_data_engineer",
    title: "Data Engineer",
    category: "Data & AI",
    required_skills: ["Python", "Big Data", "Machine Learning", "SQL", "Spark"],
    riasec_tags: ["R", "I", "C"],
    min_education_level: "Bachelor's",
    salary_range: { low: 95000, high: 165000, currency: "USD" },
    growth_outlook: "High",
    description: "Construct distributed data pipelines, maintain data lakes, and optimize data warehousing performance."
  },
  "Content Strategist": {
    career_id: "car_content_strategist",
    title: "Content Strategist",
    category: "Marketing & Media",
    required_skills: ["Copywriting", "SEO", "Social Media", "Content Writing", "Storytelling"],
    riasec_tags: ["A", "E", "S"],
    min_education_level: "Bachelor's",
    salary_range: { low: 58000, high: 105000, currency: "USD" },
    growth_outlook: "Moderate",
    description: "Develop editorial calendars, write engaging multi-channel brand content, and drive organic reader acquisition."
  },
  "Automation Engineer": {
    career_id: "car_automation_engineer",
    title: "Automation Engineer",
    category: "Hardware & Engineering",
    required_skills: ["Python", "Automation", "Data Analysis", "Scripting", "System Testing"],
    riasec_tags: ["R", "I", "C"],
    min_education_level: "Bachelor's",
    salary_range: { low: 80000, high: 135000, currency: "USD" },
    growth_outlook: "High",
    description: "Build automated testing scripts, continuous integration checks, and industrial process automation workflows."
  },
  "Mobile Developer": {
    career_id: "car_mobile_developer",
    title: "Mobile Developer",
    category: "Software Engineering",
    required_skills: ["Java", "Android", "UI Design", "Kotlin", "Mobile SDKs"],
    riasec_tags: ["R", "A", "I"],
    min_education_level: "Bachelor's",
    salary_range: { low: 82000, high: 145000, currency: "USD" },
    growth_outlook: "High",
    description: "Develop native and cross-platform mobile apps for iOS and Android devices with smooth interactive interfaces."
  },
  "UX Researcher": {
    career_id: "car_ux_researcher",
    title: "UX Researcher",
    category: "Design & Product",
    required_skills: ["UX Research", "Prototyping", "Interaction Design", "Usability Testing", "Qualitative Analysis"],
    riasec_tags: ["S", "I", "A"],
    min_education_level: "Bachelor's / Master's",
    salary_range: { low: 80000, high: 140000, currency: "USD" },
    growth_outlook: "High",
    description: "Synthesize user interviews, conduct usability sessions, and deliver design recommendations to product teams."
  },
  "Cybersecurity Specialist": {
    career_id: "car_cybersecurity_specialist",
    title: "Cybersecurity Specialist",
    category: "Security & IT",
    required_skills: ["Python", "Cybersecurity", "Network Security", "Ethical Hacking", "Firewalls"],
    riasec_tags: ["C", "R", "I"],
    min_education_level: "Bachelor's",
    salary_range: { low: 85000, high: 150000, currency: "USD" },
    growth_outlook: "High",
    description: "Implement defense-in-depth security architectures, perform penetration testing, and enforce compliance."
  },
  "Cloud Engineer": {
    career_id: "car_cloud_engineer",
    title: "Cloud Engineer",
    category: "Infrastructure",
    required_skills: ["Cloud Computing", "Python", "DevOps", "AWS/GCP/Azure", "Terraform"],
    riasec_tags: ["R", "I", "C"],
    min_education_level: "Bachelor's",
    salary_range: { low: 90000, high: 158000, currency: "USD" },
    growth_outlook: "High",
    description: "Architect cloud infrastructure, manage container orchestration, and ensure system resilience and elasticity."
  }
};

export const CAREER_FREE_COURSES_MAP: Record<string, EducationProgram[]> = {
  "Data Scientist": [
    {
      program_name: "Python for Data Science & Machine Learning Masterclass",
      provider: "freeCodeCamp.org",
      type: "Free YouTube Masterclass",
      duration_months: 2,
      cost: 0,
      mode: "Online",
      tradeoff: "100% Free & Self-Paced (Complete from zero to advanced)",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=LHBE6Q9XlzI",
      youtube_channel: "freeCodeCamp.org",
      video_embed_id: "LHBE6Q9XlzI",
      free_course_url: "https://www.freecodecamp.org/learn/data-analysis-with-python-v7/",
      badge: "100% Free • Full Course (12 Hours)",
      syllabus_highlights: ["Pandas & NumPy data manipulation", "Matplotlib & Seaborn visualization", "Scikit-Learn ML models", "Real-world dataset projects"],
      suggested_videos: [
        {
          title: "Part 1: Python NumPy, Pandas & Data Wrangling Foundation",
          youtube_url: "https://www.youtube.com/watch?v=LHBE6Q9XlzI",
          video_embed_id: "LHBE6Q9XlzI",
          channel: "freeCodeCamp.org",
          duration: "4 hours 15 mins",
          topics: ["NumPy arrays", "Pandas DataFrame indexing", "Cleaning missing values", "Data merging & joins"]
        },
        {
          title: "Part 2: Exploratory Data Analysis & Statistical Visualization",
          youtube_url: "https://www.youtube.com/watch?v=GPVsHOlRBBI",
          video_embed_id: "GPVsHOlRBBI",
          channel: "freeCodeCamp.org",
          duration: "3 hours 40 mins",
          topics: ["Matplotlib charts", "Seaborn distributions", "Correlation heatmaps", "Outlier detection"]
        },
        {
          title: "Part 3: Scikit-Learn Machine Learning Models & Evaluation",
          youtube_url: "https://www.youtube.com/watch?v=0B5eIE_1vpU",
          video_embed_id: "0B5eIE_1vpU",
          channel: "freeCodeCamp.org",
          duration: "4 hours 30 mins",
          topics: ["Linear & Logistic Regression", "Random Forest classifier", "Cross validation", "Hyperparameter tuning"]
        },
        {
          title: "Part 4: End-to-End Data Science Project Deployment",
          youtube_url: "https://www.youtube.com/watch?v=xl0N7tHiwlw",
          video_embed_id: "xl0N7tHiwlw",
          channel: "freeCodeCamp.org",
          duration: "2 hours 10 mins",
          topics: ["Streamlit dashboard", "FastAPI model serving", "GitHub repository", "Cloud deployment"]
        }
      ]
    },
    {
      program_name: "CS50's Introduction to AI with Python",
      provider: "Harvard University (CS50)",
      type: "Free OpenCourseWare & YouTube",
      duration_months: 3,
      cost: 0,
      mode: "Online",
      tradeoff: "Rigorous academic curriculum with zero tuition cost",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=5NgNicANyqM",
      youtube_channel: "CS50",
      video_embed_id: "5NgNicANyqM",
      free_course_url: "https://cs50.harvard.edu/ai/",
      badge: "Free Harvard Course",
      syllabus_highlights: ["Search algorithms & Minimax", "Probability & Bayesian networks", "Neural networks & Transformers", "Reinforcement learning"],
      suggested_videos: [
        {
          title: "Lecture 0: Search Algorithms, BFS, DFS & A* Search",
          youtube_url: "https://www.youtube.com/watch?v=5NgNicANyqM",
          video_embed_id: "5NgNicANyqM",
          channel: "CS50",
          duration: "1 hour 45 mins",
          topics: ["Graph traversal", "Heuristic search", "Minimax algorithm", "Alpha-beta pruning"]
        },
        {
          title: "Lecture 1: Knowledge Representation & Logical Inference",
          youtube_url: "https://www.youtube.com/watch?v=d_b_W_FhPFE",
          video_embed_id: "d_b_W_FhPFE",
          channel: "CS50",
          duration: "1 hour 35 mins",
          topics: ["Propositional logic", "Model checking", "First-order logic", "Inference rules"]
        },
        {
          title: "Lecture 2: Probability, Bayes' Rule & Markov Models",
          youtube_url: "https://www.youtube.com/watch?v=eYk9l0tZ8y4",
          video_embed_id: "eYk9l0tZ8y4",
          channel: "CS50",
          duration: "1 hour 50 mins",
          topics: ["Conditional probability", "Bayesian networks", "Sampling algorithms", "Hidden Markov Models"]
        },
        {
          title: "Lecture 3: Neural Networks, Deep Learning & PyTorch",
          youtube_url: "https://www.youtube.com/watch?v=q6gX_sB9f7c",
          video_embed_id: "q6gX_sB9f7c",
          channel: "CS50",
          duration: "2 hours 10 mins",
          topics: ["Perceptrons", "Activation functions", "Loss gradient descent", "Convolutional networks"]
        }
      ]
    },
    {
      program_name: "StatQuest Machine Learning & Statistics Master Playlist",
      provider: "StatQuest with Josh Starmer",
      type: "Free YouTube Course",
      duration_months: 1,
      cost: 0,
      mode: "Online",
      tradeoff: "Intuitive visual explanations of mathematical concepts",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=Gv9_4yMHFhI",
      youtube_channel: "StatQuest",
      video_embed_id: "Gv9_4yMHFhI",
      free_course_url: "https://statquest.org/",
      badge: "Free YouTube Series",
      syllabus_highlights: ["ROC curves & AUC", "Logistic regression & trees", "PCA & t-SNE reduction", "XGBoost & Random Forests"],
      suggested_videos: [
        {
          title: "StatQuest: Machine Learning Fundamentals & ROC Curves",
          youtube_url: "https://www.youtube.com/watch?v=Gv9_4yMHFhI",
          video_embed_id: "Gv9_4yMHFhI",
          channel: "StatQuest",
          duration: "55 mins",
          topics: ["Sensitivity & Specificity", "Confusion matrix", "ROC AUC interpretation", "Threshold optimization"]
        },
        {
          title: "StatQuest: Decision Trees & Random Forests Clearly Explained",
          youtube_url: "https://www.youtube.com/watch?v=7VeUPuFGJHk",
          video_embed_id: "7VeUPuFGJHk",
          channel: "StatQuest",
          duration: "1 hour 15 mins",
          topics: ["Gini impurity", "Information gain", "Bootstrap aggregation", "Out-of-bag error"]
        },
        {
          title: "StatQuest: Principal Component Analysis (PCA) Step-by-Step",
          youtube_url: "https://www.youtube.com/watch?v=FgakZw6K1QQ",
          video_embed_id: "FgakZw6K1QQ",
          channel: "StatQuest",
          duration: "45 mins",
          topics: ["Dimensionality reduction", "Eigenvalues & Eigenvectors", "Scree plots", "Variance explanation"]
        }
      ]
    }
  ],
  "Software Engineer": [
    {
      program_name: "CS50x: Introduction to Computer Science",
      provider: "Harvard University",
      type: "Free OpenCourseWare & YouTube",
      duration_months: 3,
      cost: 0,
      mode: "Online",
      tradeoff: "World-standard foundational CS curriculum with zero fees",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=8mAITcNt710",
      youtube_channel: "CS50",
      video_embed_id: "8mAITcNt710",
      free_course_url: "https://cs50.harvard.edu/x/",
      badge: "100% Free • Harvard CS50",
      syllabus_highlights: ["C, Python, SQL & Algorithms", "Memory management & Pointers", "Data structures (Trees, Hash Tables)", "Full-stack web project"],
      suggested_videos: [
        {
          title: "Lecture 0: Computational Thinking & Scratch Foundations",
          youtube_url: "https://www.youtube.com/watch?v=8mAITcNt710",
          video_embed_id: "8mAITcNt710",
          channel: "CS50",
          duration: "2 hours 15 mins",
          topics: ["Binary numbers", "ASCII & Unicode", "Algorithms & pseudocode", "Control structures"]
        },
        {
          title: "Lecture 1: C Programming Language & Memory Logic",
          youtube_url: "https://www.youtube.com/watch?v=e9Eds2RC_x8",
          video_embed_id: "e9Eds2RC_x8",
          channel: "CS50",
          duration: "2 hours 30 mins",
          topics: ["Compilers & Linkers", "Variables & Types", "Conditionals & Loops", "Command line arguments"]
        },
        {
          title: "Lecture 3: Algorithms, Sorting & Big O Notation",
          youtube_url: "https://www.youtube.com/watch?v=4U_q5Qc_Pcw",
          video_embed_id: "4U_q5Qc_Pcw",
          channel: "CS50",
          duration: "2 hours 05 mins",
          topics: ["Linear vs Binary Search", "Bubble & Selection Sort", "Merge Sort recursion", "O(N log N) complexity"]
        },
        {
          title: "Lecture 5: Data Structures, Pointers & Linked Lists",
          youtube_url: "https://www.youtube.com/watch?v=2T-A_39wg7U",
          video_embed_id: "2T-A_39wg7U",
          channel: "CS50",
          duration: "2 hours 20 mins",
          topics: ["Dynamic memory malloc/free", "Linked list traversal", "Binary search trees", "Hash maps"]
        }
      ]
    },
    {
      program_name: "Data Structures & Algorithms Course for Coding Interviews",
      provider: "freeCodeCamp.org / NeetCode",
      type: "Free YouTube Masterclass",
      duration_months: 2,
      cost: 0,
      mode: "Online",
      tradeoff: "Direct preparation for technical software engineering rounds",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=KLlXCFG5TnA",
      youtube_channel: "freeCodeCamp.org",
      video_embed_id: "KLlXCFG5TnA",
      free_course_url: "https://neetcode.io/",
      badge: "Free FAANG Prep Course",
      syllabus_highlights: ["Arrays & Dynamic Programming", "Binary Search & Graph Traversal", "System Design Fundamentals", "LeetCode pattern mastery"],
      suggested_videos: [
        {
          title: "DSA Part 1: Arrays, Hashing, Two Pointers & Sliding Window",
          youtube_url: "https://www.youtube.com/watch?v=KLlXCFG5TnA",
          video_embed_id: "KLlXCFG5TnA",
          channel: "NeetCode / freeCodeCamp",
          duration: "3 hours 10 mins",
          topics: ["Hash Map lookups", "Two sum pattern", "Sliding window optimization", "Kadane's algorithm"]
        },
        {
          title: "DSA Part 2: Trees, Graphs, BFS/DFS & Dijkstra's Algorithm",
          youtube_url: "https://www.youtube.com/watch?v=tWVWeAqZ0WU",
          video_embed_id: "tWVWeAqZ0WU",
          channel: "freeCodeCamp.org",
          duration: "4 hours 00 mins",
          topics: ["Binary tree traversals", "Adjacency matrix/list", "Cycle detection in graphs", "Topological sort"]
        },
        {
          title: "DSA Part 3: Dynamic Programming & Backtracking Masterclass",
          youtube_url: "https://www.youtube.com/watch?v=oBt53YbR9Kk",
          video_embed_id: "oBt53YbR9Kk",
          channel: "freeCodeCamp.org",
          duration: "5 hours 15 mins",
          topics: ["Memoization vs Tabulation", "Knapsack 0/1", "Longest common subsequence", "State transitions"]
        }
      ]
    },
    {
      program_name: "Modern Software Engineering & Git Version Control",
      provider: "MIT OpenCourseWare (The Missing Semester)",
      type: "Free MIT Course",
      duration_months: 1,
      cost: 0,
      mode: "Online",
      tradeoff: "Master industry developer tooling and command-line efficiency",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=Z56Jmr9Z34Q",
      youtube_channel: "MIT OpenCourseWare",
      video_embed_id: "Z56Jmr9Z34Q",
      free_course_url: "https://missing.csail.mit.edu/",
      badge: "Free MIT Course",
      syllabus_highlights: ["Shell tools & scripting", "Git branching & internals", "Debugging & profiling", "CI/CD & Security"],
      suggested_videos: [
        {
          title: "MIT OCW: Course Overview & Shell Automation Mastery",
          youtube_url: "https://www.youtube.com/watch?v=Z56Jmr9Z34Q",
          video_embed_id: "Z56Jmr9Z34Q",
          channel: "MIT OpenCourseWare",
          duration: "1 hour 20 mins",
          topics: ["Bash pipes & redirection", "Grep, sed & awk", "Environment variables", "Process management"]
        },
        {
          title: "MIT OCW: Version Control (Git) Data Model & Branching",
          youtube_url: "https://www.youtube.com/watch?v=2sjqTHE0zok",
          video_embed_id: "2sjqTHE0zok",
          channel: "MIT OpenCourseWare",
          duration: "1 hour 15 mins",
          topics: ["Git directed acyclic graph", "Rebasing vs Merging", "Interactive staging", "Resolving merge conflicts"]
        }
      ]
    }
  ],
  "UX Designer": [
    {
      program_name: "UI / UX Design Full Course - Beginner to Pro",
      provider: "freeCodeCamp.org & Daniel Walter Scott",
      type: "Free YouTube Masterclass",
      duration_months: 2,
      cost: 0,
      mode: "Online",
      tradeoff: "Comprehensive 100% free hands-on Figma & UX research track",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=c9Wg6Cb_YlU",
      youtube_channel: "freeCodeCamp.org",
      video_embed_id: "c9Wg6Cb_YlU",
      free_course_url: "https://www.freecodecamp.org/",
      badge: "100% Free • Figma & UX",
      syllabus_highlights: ["User persona & wireframing", "Figma auto-layout & component variants", "Design systems & typography", "Interactive clickable prototypes"],
      suggested_videos: [
        {
          title: "Chapter 1: UX Research, Information Architecture & Wireframes",
          youtube_url: "https://www.youtube.com/watch?v=c9Wg6Cb_YlU",
          video_embed_id: "c9Wg6Cb_YlU",
          channel: "freeCodeCamp.org",
          duration: "3 hours 20 mins",
          topics: ["User journey mapping", "Card sorting", "Low-fidelity paper sketches", "Digital wireframes"]
        },
        {
          title: "Chapter 2: Figma Design System, Auto-Layout & UI Components",
          youtube_url: "https://www.youtube.com/watch?v=jwMqXwio78A",
          video_embed_id: "jwMqXwio78A",
          channel: "Flux Academy",
          duration: "2 hours 15 mins",
          topics: ["Auto-layout nesting", "Design tokens & color styles", "Component variants & properties", "Responsive grids"]
        },
        {
          title: "Chapter 3: Interactive Micro-Animations & Usability Testing",
          youtube_url: "https://www.youtube.com/watch?v=YiLUYf4HDh8",
          video_embed_id: "YiLUYf4HDh8",
          channel: "freeCodeCamp.org",
          duration: "2 hours 45 mins",
          topics: ["Smart animate transitions", "Usability test script writing", "A/B testing designs", "Design-to-dev handoff"]
        }
      ]
    },
    {
      program_name: "Google UX Design Professional Certificate (Free Audit)",
      provider: "Google on Coursera",
      type: "Free Course Audit",
      duration_months: 3,
      cost: 0,
      mode: "Online",
      tradeoff: "Official Google curriculum available completely free via audit mode",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=YwEVj7j3-eY",
      youtube_channel: "Google Career Certificates",
      video_embed_id: "YwEVj7j3-eY",
      free_course_url: "https://grow.google/certificates/ux-design/",
      badge: "Google Official Curriculum",
      syllabus_highlights: ["Foundations of UX Design", "Empathy maps & personas", "Figma prototype testing", "Portfolio case study building"],
      suggested_videos: [
        {
          title: "Google UX Series: Foundations of User Experience Design",
          youtube_url: "https://www.youtube.com/watch?v=YwEVj7j3-eY",
          video_embed_id: "YwEVj7j3-eY",
          channel: "Google Career Certificates",
          duration: "1 hour 30 mins",
          topics: ["User-centered design process", "Accessibility & WCAG compliance", "Design sprints", "UX bias prevention"]
        }
      ]
    }
  ],
  "AI Researcher": [
    {
      program_name: "Neural Networks: Zero to Hero by Andrej Karpathy",
      provider: "Andrej Karpathy (Ex-OpenAI / Tesla AI)",
      type: "Free YouTube Masterclass",
      duration_months: 3,
      cost: 0,
      mode: "Online",
      tradeoff: "World-class deepest intuition on training GPTs & micrograd from scratch",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=VMj-3S1tku0",
      youtube_channel: "Andrej Karpathy",
      video_embed_id: "VMj-3S1tku0",
      free_course_url: "https://github.com/karpathy/nn-zero-to-hero",
      badge: "100% Free • Karpathy AI Series",
      syllabus_highlights: ["Backpropagation & micrograd from scratch", "Makemore & language models", "Building GPT-2 from scratch", "Attention mechanism & Transformer math"],
      suggested_videos: [
        {
          title: "Lecture 1: The Spelled-Out Intro to Neural Networks and Backpropagation",
          youtube_url: "https://www.youtube.com/watch?v=VMj-3S1tku0",
          video_embed_id: "VMj-3S1tku0",
          channel: "Andrej Karpathy",
          duration: "2 hours 25 mins",
          topics: ["Building micrograd autograd engine", "Scalar values & computation graphs", "Chain rule of calculus", "Training multi-layer perceptron"]
        },
        {
          title: "Lecture 2: The Spelled-Out Intro to Language Modeling (Building Makemore)",
          youtube_url: "https://www.youtube.com/watch?v=PaCmpygFfXo",
          video_embed_id: "PaCmpygFfXo",
          channel: "Andrej Karpathy",
          duration: "1 hour 58 mins",
          topics: ["Bigram language models", "Negative log likelihood loss", "PyTorch tensor operations", "Softmax probability distribution"]
        },
        {
          title: "Lecture 3: Let's Build GPT: from Scratch, in Code, Spelled Out",
          youtube_url: "https://www.youtube.com/watch?v=kCc8FmEb1nY",
          video_embed_id: "kCc8FmEb1nY",
          channel: "Andrej Karpathy",
          duration: "1 hour 56 mins",
          topics: ["Self-attention mechanisms", "Multi-head attention blocks", "Positional embeddings", "Training custom nanoGPT"]
        }
      ]
    },
    {
      program_name: "MIT 6.S191: Introduction to Deep Learning",
      provider: "MIT OpenCourseWare",
      type: "Free MIT University Course",
      duration_months: 2,
      cost: 0,
      mode: "Online",
      tradeoff: "Official MIT lectures on cutting-edge neural architectures",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=5tvmMX8r_OM",
      youtube_channel: "MIT OpenCourseWare",
      video_embed_id: "5tvmMX8r_OM",
      free_course_url: "http://introtodeeplearning.com/",
      badge: "Free MIT Course",
      syllabus_highlights: ["Computer vision & CNNs", "Generative models & Diffusion", "Reinforcement learning", "Autonomous agents & ethics"],
      suggested_videos: [
        {
          title: "MIT 6.S191 Lecture 1: Deep Learning Foundations & Perceptrons",
          youtube_url: "https://www.youtube.com/watch?v=5tvmMX8r_OM",
          video_embed_id: "5tvmMX8r_OM",
          channel: "MIT OpenCourseWare",
          duration: "45 mins",
          topics: ["Non-linear activations", "Loss optimization", "Stochastic gradient descent", "Batch normalization"]
        },
        {
          title: "MIT 6.S191 Lecture 2: Recurrent Neural Networks, Transformers & Attention",
          youtube_url: "https://www.youtube.com/watch?v=qjrad0V0uXY",
          video_embed_id: "qjrad0V0uXY",
          channel: "MIT OpenCourseWare",
          duration: "50 mins",
          topics: ["Sequential modeling", "Vanishing gradients", "Attention score computation", "BERT & GPT architecture"]
        }
      ]
    }
  ],
  "Data Analyst": [
    {
      program_name: "Full Data Analyst Bootcamp - SQL, Excel, Tableau & Python",
      provider: "Alex The Analyst",
      type: "Free YouTube Full Bootcamp",
      duration_months: 2,
      cost: 0,
      mode: "Online",
      tradeoff: "End-to-end practical job-ready analytics portfolio build",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=rGx1QNdYzvs",
      youtube_channel: "Alex The Analyst",
      video_embed_id: "rGx1QNdYzvs",
      free_course_url: "https://www.youtube.com/playlist?list=PLUaB-1hjhk8H48Pj32z4GZgGWyylqv85f",
      badge: "100% Free • Complete Bootcamp",
      syllabus_highlights: ["Advanced SQL joins, CTEs & Window functions", "Excel pivot tables, XLOOKUP & dashboards", "Tableau & Power BI visual storytelling", "Python Pandas data cleaning"],
      suggested_videos: [
        {
          title: "Module 1: Complete SQL for Data Analytics (Beginner to Advanced)",
          youtube_url: "https://www.youtube.com/watch?v=rGx1QNdYzvs",
          video_embed_id: "rGx1QNdYzvs",
          channel: "Alex The Analyst",
          duration: "4 hours 20 mins",
          topics: ["SELECT, WHERE, GROUP BY", "INNER / LEFT / FULL JOINs", "Common Table Expressions (CTEs)", "OVER (PARTITION BY) window functions"]
        },
        {
          title: "Module 2: Advanced Microsoft Excel for Business Analytics",
          youtube_url: "https://www.youtube.com/watch?v=OpEQbA_Q4P4",
          video_embed_id: "OpEQbA_Q4P4",
          channel: "Alex The Analyst",
          duration: "2 hours 45 mins",
          topics: ["XLOOKUP & INDEX/MATCH", "Pivot tables & Slicers", "Conditional formatting logic", "Executive KPI summary cards"]
        },
        {
          title: "Module 3: Tableau & Power BI Interactive Dashboard Creation",
          youtube_url: "https://www.youtube.com/watch?v=6mOVmW5h1_E",
          video_embed_id: "6mOVmW5h1_E",
          channel: "Alex The Analyst",
          duration: "3 hours 15 mins",
          topics: ["Data connections & relationships", "Calculated fields & parameters", "Interactive filters", "Publishing live dashboards"]
        }
      ]
    },
    {
      program_name: "SQL & Relational Databases for Beginners",
      provider: "freeCodeCamp.org",
      type: "Free YouTube Course",
      duration_months: 1,
      cost: 0,
      mode: "Online",
      tradeoff: "Master SQL queries and database schema normalization with zero fees",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=HXV3zeQKqGY",
      youtube_channel: "freeCodeCamp.org",
      video_embed_id: "HXV3zeQKqGY",
      free_course_url: "https://www.freecodecamp.org/learn/relational-database/",
      badge: "Free Interactive + Video",
      syllabus_highlights: ["PostgreSQL & MySQL syntax", "CRUD operations & table design", "Indexing & query optimization", "Database normalization (3NF)"],
      suggested_videos: [
        {
          title: "SQL Tutorial - Full Database Course for Beginners",
          youtube_url: "https://www.youtube.com/watch?v=HXV3zeQKqGY",
          video_embed_id: "HXV3zeQKqGY",
          channel: "freeCodeCamp.org",
          duration: "4 hours 20 mins",
          topics: ["Schema creation", "Foreign keys", "Aggregate functions", "Nested queries"]
        }
      ]
    }
  ],
  "Full Stack Developer": [
    {
      program_name: "Full Stack Web Development Curriculum (React, Node, SQL)",
      provider: "freeCodeCamp.org",
      type: "Free YouTube Masterclass",
      duration_months: 3,
      cost: 0,
      mode: "Online",
      tradeoff: "Complete full-stack engineering blueprint with live projects",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=nu_pCVPKzTk",
      youtube_channel: "freeCodeCamp.org",
      video_embed_id: "nu_pCVPKzTk",
      free_course_url: "https://www.freecodecamp.org/",
      badge: "100% Free • Full Stack Track",
      syllabus_highlights: ["Modern ES6+ JavaScript & TypeScript", "React hooks, state management & Tailwind CSS", "Express.js REST APIs & JWT Auth", "PostgreSQL & Prisma ORM database"],
      suggested_videos: [
        {
          title: "Full Stack Part 1: Modern React, Hooks & Tailwind CSS UI",
          youtube_url: "https://www.youtube.com/watch?v=bMknfKXIFA8",
          video_embed_id: "bMknfKXIFA8",
          channel: "freeCodeCamp.org",
          duration: "5 hours 30 mins",
          topics: ["Component state & props", "useEffect lifecycle", "Custom hooks creation", "Tailwind utility styling"]
        },
        {
          title: "Full Stack Part 2: Node.js, Express & RESTful API Architecture",
          youtube_url: "https://www.youtube.com/watch?v=Oe421EPjeBE",
          video_embed_id: "Oe421EPjeBE",
          channel: "freeCodeCamp.org",
          duration: "4 hours 45 mins",
          topics: ["Routing & Middlewares", "JWT token authentication", "Input validation with Zod", "Error handling architecture"]
        },
        {
          title: "Full Stack Part 3: PostgreSQL Database, Prisma ORM & CRUD Operations",
          youtube_url: "https://www.youtube.com/watch?v=RebA5J-rlhU",
          video_embed_id: "RebA5J-rlhU",
          channel: "freeCodeCamp.org",
          duration: "3 hours 10 mins",
          topics: ["Database migrations", "Prisma client queries", "Relations & Foreign keys", "Production database pooling"]
        }
      ]
    },
    {
      program_name: "Modern React & Next.js Full Stack Course",
      provider: "Traversy Media",
      type: "Free YouTube Course",
      duration_months: 1,
      cost: 0,
      mode: "Online",
      tradeoff: "Production-ready full-stack web application deployment",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=w7ejDZ8SWv8",
      youtube_channel: "Traversy Media",
      video_embed_id: "w7ejDZ8SWv8",
      free_course_url: "https://www.traversymedia.com/",
      badge: "Free YouTube Masterclass",
      syllabus_highlights: ["Server Components & SSR", "API routes & Middleware", "Tailwind CSS responsive design", "Vercel & Docker deployment"],
      suggested_videos: [
        {
          title: "Next.js Full Course - Build and Deploy Full-Stack Applications",
          youtube_url: "https://www.youtube.com/watch?v=w7ejDZ8SWv8",
          video_embed_id: "w7ejDZ8SWv8",
          channel: "Traversy Media",
          duration: "2 hours 15 mins",
          topics: ["App router directory structure", "Server actions", "MongoDB / SQL connection", "Deployment to Vercel"]
        }
      ]
    }
  ],
  "Cybersecurity Analyst": [
    {
      program_name: "Cybersecurity Full Course for Beginners",
      provider: "freeCodeCamp.org & MyCS",
      type: "Free YouTube Masterclass",
      duration_months: 2,
      cost: 0,
      mode: "Online",
      tradeoff: "Covers network protocols, defensive security, and incident response",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=inWWhr5tnEA",
      youtube_channel: "freeCodeCamp.org",
      video_embed_id: "inWWhr5tnEA",
      free_course_url: "https://www.freecodecamp.org/",
      badge: "100% Free • Security Track",
      syllabus_highlights: ["TCP/IP, Wireshark packet capture", "Firewalls, IDS/IPS & SIEM", "Cryptography, SSL/TLS & Hash algorithms", "Vulnerability assessment & Pen-testing"],
      suggested_videos: [
        {
          title: "Module 1: Networking Basics, OSI Model & Wireshark Analysis",
          youtube_url: "https://www.youtube.com/watch?v=inWWhr5tnEA",
          video_embed_id: "inWWhr5tnEA",
          channel: "freeCodeCamp.org",
          duration: "3 hours 45 mins",
          topics: ["OSI 7-layer model", "Packet capture analysis", "DNS, DHCP & Subnetting", "Port scanning with Nmap"]
        },
        {
          title: "Module 2: Ethical Hacking, Web App Security & OWASP Top 10",
          youtube_url: "https://www.youtube.com/watch?v=3Kq1MIfTWCE",
          video_embed_id: "3Kq1MIfTWCE",
          channel: "NetworkChuck",
          duration: "2 hours 50 mins",
          topics: ["SQL Injection attacks", "Cross-Site Scripting (XSS)", "Burp Suite proxying", "Privilege escalation"]
        }
      ]
    },
    {
      program_name: "CompTIA Security+ Full Training Course (SY0-701)",
      provider: "Professor Messer / NetworkChuck",
      type: "Free YouTube Course Series",
      duration_months: 2,
      cost: 0,
      mode: "Online",
      tradeoff: "Prepares directly for industry-recognized Security+ certification",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=3Kq1MIfTWCE",
      youtube_channel: "NetworkChuck",
      video_embed_id: "3Kq1MIfTWCE",
      free_course_url: "https://www.professormesser.com/",
      badge: "Free Cert Prep Series",
      syllabus_highlights: ["Threats, attacks & vulnerabilities", "Identity & Access Management (IAM)", "Security operations & incident mitigation", "Governance, risk & compliance"],
      suggested_videos: [
        {
          title: "Security+ SY0-701: Threat Actors, Attack Vectors & Cryptography",
          youtube_url: "https://www.youtube.com/watch?v=3Kq1MIfTWCE",
          video_embed_id: "3Kq1MIfTWCE",
          channel: "NetworkChuck",
          duration: "1 hour 45 mins",
          topics: ["Malware categories", "Ransomware defense", "Asymmetric encryption", "Public Key Infrastructure (PKI)"]
        }
      ]
    }
  ],
  "Cloud Engineer": [
    {
      program_name: "AWS Certified Solutions Architect Associate Full Course",
      provider: "freeCodeCamp.org & Andrew Brown",
      type: "Free YouTube Masterclass",
      duration_months: 2,
      cost: 0,
      mode: "Online",
      tradeoff: "Extensive hands-on AWS console & architecture design labs",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=Ia-UEYYR44s",
      youtube_channel: "freeCodeCamp.org",
      video_embed_id: "Ia-UEYYR44s",
      free_course_url: "https://exampro.co/",
      badge: "100% Free • 16-Hour Course",
      syllabus_highlights: ["EC2, VPC, Subnets & Route 53", "S3, EBS, DynamoDB & RDS", "Lambda serverless & IAM roles", "High availability & disaster recovery"],
      suggested_videos: [
        {
          title: "AWS SAA-C03 Part 1: VPC Networking, Subnets & EC2 Compute",
          youtube_url: "https://www.youtube.com/watch?v=Ia-UEYYR44s",
          video_embed_id: "Ia-UEYYR44s",
          channel: "freeCodeCamp.org",
          duration: "4 hours 30 mins",
          topics: ["Virtual Private Cloud", "Security Groups & NACLs", "Auto Scaling groups", "Elastic Load Balancing"]
        },
        {
          title: "AWS SAA-C03 Part 2: Cloud Storage, Databases & Serverless",
          youtube_url: "https://www.youtube.com/watch?v=Ia-UEYYR44s",
          video_embed_id: "Ia-UEYYR44s",
          channel: "freeCodeCamp.org",
          duration: "5 hours 00 mins",
          topics: ["S3 bucket policies & encryption", "RDS multi-AZ deployments", "AWS Lambda triggers", "CloudWatch logging"]
        }
      ]
    },
    {
      program_name: "DevOps & Docker / Kubernetes for Beginners",
      provider: "TechWorld with Nana",
      type: "Free YouTube Playlist",
      duration_months: 1,
      cost: 0,
      mode: "Online",
      tradeoff: "Industry standard container orchestration with practical examples",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=pg19Z8LL06w",
      youtube_channel: "TechWorld with Nana",
      video_embed_id: "pg19Z8LL06w",
      free_course_url: "https://www.techworld-with-nana.com/",
      badge: "Free YouTube Series",
      syllabus_highlights: ["Docker containers & Dockerfile", "Kubernetes Pods, Services & Ingress", "CI/CD pipelines with GitHub Actions", "Infrastructure as Code (Terraform)"],
      suggested_videos: [
        {
          title: "Docker Tutorial for Beginners - Full Free Course",
          youtube_url: "https://www.youtube.com/watch?v=pg19Z8LL06w",
          video_embed_id: "pg19Z8LL06w",
          channel: "TechWorld with Nana",
          duration: "3 hours 10 mins",
          topics: ["Docker images & layers", "Docker Compose multi-service", "Docker volumes & networking", "Best practices for Dockerfile"]
        },
        {
          title: "Kubernetes Course for Beginners - Pods, Services, Deployments",
          youtube_url: "https://www.youtube.com/watch?v=X48VuDVv0do",
          video_embed_id: "X48VuDVv0do",
          channel: "TechWorld with Nana",
          duration: "4 hours 00 mins",
          topics: ["Kubernetes architecture", "YAML manifests", "ConfigMaps & Secrets", "Ingress controllers"]
        }
      ]
    }
  ],
  "Machine Learning Engineer": [
    {
      program_name: "Machine Learning with Python & Scikit-Learn Masterclass",
      provider: "freeCodeCamp.org & Sentdex",
      type: "Free YouTube Masterclass",
      duration_months: 2,
      cost: 0,
      mode: "Online",
      tradeoff: "Full hands-on implementation of ML algorithms from scratch",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=OGxgnH80514",
      youtube_channel: "freeCodeCamp.org",
      video_embed_id: "OGxgnH80514",
      free_course_url: "https://www.freecodecamp.org/",
      badge: "100% Free • ML Course",
      syllabus_highlights: ["Linear & Logistic Regression", "Support Vector Machines & KNN", "Clustering & Dimensionality Reduction", "Model evaluation & Hyperparameter tuning"],
      suggested_videos: [
        {
          title: "ML Lecture 1: Supervised Learning Algorithms in Python",
          youtube_url: "https://www.youtube.com/watch?v=OGxgnH80514",
          video_embed_id: "OGxgnH80514",
          channel: "freeCodeCamp.org",
          duration: "3 hours 50 mins",
          topics: ["Gradient descent calculation", "Decision boundary mapping", "K-Nearest Neighbors", "Feature scaling & standard scaler"]
        }
      ]
    },
    {
      program_name: "MLOps Zoomcamp: Production Machine Learning",
      provider: "DataTalks.Club",
      type: "Free Open-Source Course",
      duration_months: 2,
      cost: 0,
      mode: "Online",
      tradeoff: "Deploying ML pipelines with Docker, MLflow, Prefect and AWS",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=2ZX_TzE3xZ4",
      youtube_channel: "DataTalks.Club",
      video_embed_id: "2ZX_TzE3xZ4",
      free_course_url: "https://github.com/DataTalksClub/mlops-zoomcamp",
      badge: "Free MLOps Certification",
      syllabus_highlights: ["Experiment tracking with MLflow", "Pipeline orchestration with Prefect", "Model deployment with Flask & Docker", "Model monitoring with Evidently AI"],
      suggested_videos: [
        {
          title: "MLOps Week 1: Introduction to Machine Learning in Production",
          youtube_url: "https://www.youtube.com/watch?v=2ZX_TzE3xZ4",
          video_embed_id: "2ZX_TzE3xZ4",
          channel: "DataTalks.Club",
          duration: "1 hour 40 mins",
          topics: ["Experiment tracking setup", "MLflow registry", "Batch vs Web serving", "Pipeline scheduling"]
        }
      ]
    }
  ],
  "NLP Engineer": [
    {
      program_name: "Stanford CS224N: Natural Language Processing with Deep Learning",
      provider: "Stanford University Online",
      type: "Free Stanford University Course",
      duration_months: 3,
      cost: 0,
      mode: "Online",
      tradeoff: "Premier academic lecture series on Word2Vec, Attention, and LLMs",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=rmVRLeJRkl4",
      youtube_channel: "Stanford Online",
      video_embed_id: "rmVRLeJRkl4",
      free_course_url: "https://web.stanford.edu/class/cs224n/",
      badge: "Free Stanford Course",
      syllabus_highlights: ["Word vectors & syntactic parsing", "RNNs, GRUs & LSTMs", "Self-attention & Transformer architecture", "Fine-tuning Large Language Models"],
      suggested_videos: [
        {
          title: "Stanford CS224N: Lecture 1 - Word Embeddings & Word2Vec",
          youtube_url: "https://www.youtube.com/watch?v=rmVRLeJRkl4",
          video_embed_id: "rmVRLeJRkl4",
          channel: "Stanford Online",
          duration: "1 hour 20 mins",
          topics: ["Skip-gram model", "Continuous Bag of Words", "Negative sampling", "Cosine vector similarity"]
        },
        {
          title: "Stanford CS224N: Lecture 5 - Self-Attention and Transformers",
          youtube_url: "https://www.youtube.com/watch?v=ptuGllU5SQQ",
          video_embed_id: "ptuGllU5SQQ",
          channel: "Stanford Online",
          duration: "1 hour 18 mins",
          topics: ["Query, Key, Value computation", "Scaled dot-product attention", "Encoder-Decoder models", "Pretraining vs Fine-tuning"]
        }
      ]
    }
  ],
  "Front-end Developer": [
    {
      program_name: "Frontend Web Development Bootcamp (HTML, CSS, JavaScript, React)",
      provider: "freeCodeCamp.org",
      type: "Free YouTube Masterclass",
      duration_months: 2,
      cost: 0,
      mode: "Online",
      tradeoff: "100% Free foundational frontend course with interactive code labs",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=mU6anWqZJcc",
      youtube_channel: "freeCodeCamp.org",
      video_embed_id: "mU6anWqZJcc",
      free_course_url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/",
      badge: "100% Free • Frontend Track",
      syllabus_highlights: ["Semantic HTML5 & Modern Flexbox/Grid CSS", "JavaScript DOM manipulation & Async/Await", "React components, state & props", "Tailwind CSS & responsive animations"],
      suggested_videos: [
        {
          title: "HTML5 & Modern CSS3 Full Course - Responsive Web Design",
          youtube_url: "https://www.youtube.com/watch?v=mU6anWqZJcc",
          video_embed_id: "mU6anWqZJcc",
          channel: "freeCodeCamp.org",
          duration: "4 hours 00 mins",
          topics: ["Flexbox layout", "CSS Grid template areas", "Media queries & viewport units", "Semantic web markup"]
        },
        {
          title: "JavaScript Programming Tutorial for Beginners",
          youtube_url: "https://www.youtube.com/watch?v=jS4aFq5-91M",
          video_embed_id: "jS4aFq5-91M",
          channel: "freeCodeCamp.org",
          duration: "3 hours 30 mins",
          topics: ["ES6 features", "Event listeners", "Fetch API & JSON handling", "Array map, filter, reduce"]
        },
        {
          title: "React JS Full Course - Beginner to Advanced",
          youtube_url: "https://www.youtube.com/watch?v=bMknfKXIFA8",
          video_embed_id: "bMknfKXIFA8",
          channel: "freeCodeCamp.org",
          duration: "5 hours 30 mins",
          topics: ["useState & useEffect", "Conditional rendering", "Passing callbacks", "Lifting state up"]
        }
      ]
    }
  ],
  "Embedded Systems Engineer": [
    {
      program_name: "Embedded Systems & C++ Programming Tutorial",
      provider: "freeCodeCamp.org & MIT OCW",
      type: "Free YouTube Masterclass",
      duration_months: 3,
      cost: 0,
      mode: "Online",
      tradeoff: "Hands-on firmware, microcontroller registers, and hardware interfaces",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=vLnPwxZdW4Y",
      youtube_channel: "freeCodeCamp.org",
      video_embed_id: "vLnPwxZdW4Y",
      free_course_url: "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
      badge: "100% Free • Firmware & C++",
      syllabus_highlights: ["C/C++ bitwise operations & memory pointers", "ARM Cortex-M & AVR microcontroller registers", "UART, SPI, I2C communication protocols", "FreeRTOS task scheduling"],
      suggested_videos: [
        {
          title: "C++ Programming Course - Beginner to Advanced",
          youtube_url: "https://www.youtube.com/watch?v=vLnPwxZdW4Y",
          video_embed_id: "vLnPwxZdW4Y",
          channel: "freeCodeCamp.org",
          duration: "4 hours 45 mins",
          topics: ["Pointers & References", "Object-Oriented C++", "Memory allocation", "Standard Template Library (STL)"]
        },
        {
          title: "Microcontroller Hardware Programming & Registers",
          youtube_url: "https://www.youtube.com/watch?v=3V9eqvkMzHA",
          video_embed_id: "3V9eqvkMzHA",
          channel: "freeCodeCamp.org",
          duration: "3 hours 10 mins",
          topics: ["GPIO pin registers", "Timer interrupts", "ADC analog readings", "PWM signal generation"]
        }
      ]
    }
  ],
  "Project Manager": [
    {
      program_name: "Project Management Fundamentals & Agile Scrum",
      provider: "freeCodeCamp.org & Google Careers",
      type: "Free YouTube Course",
      duration_months: 1,
      cost: 0,
      mode: "Online",
      tradeoff: "Master modern sprint planning, Gantt charts, and stakeholder management",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=P_V1Zvhv3c4",
      youtube_channel: "freeCodeCamp.org",
      video_embed_id: "P_V1Zvhv3c4",
      free_course_url: "https://grow.google/certificates/project-management/",
      badge: "100% Free • Agile / Scrum",
      syllabus_highlights: ["Project charter & scope definition", "Agile sprint ceremonies & Kanban", "Risk mitigation & budgeting", "Jira & Trello workflows"],
      suggested_videos: [
        {
          title: "Project Management Full Course for Beginners",
          youtube_url: "https://www.youtube.com/watch?v=P_V1Zvhv3c4",
          video_embed_id: "P_V1Zvhv3c4",
          channel: "freeCodeCamp.org",
          duration: "2 hours 15 mins",
          topics: ["Scope creep prevention", "Gantt charts & Critical path", "Sprint retrospectives", "Stakeholder communication matrix"]
        }
      ]
    }
  ],
  "Digital Marketer": [
    {
      program_name: "Digital Marketing & SEO Complete Course",
      provider: "Simplilearn & Google Digital Garage",
      type: "Free YouTube Masterclass",
      duration_months: 2,
      cost: 0,
      mode: "Online",
      tradeoff: "Covers organic SEO, Google Ads, Content Strategy & Analytics",
      is_free: true,
      youtube_url: "https://www.youtube.com/watch?v=nU-IIXBWlS4",
      youtube_channel: "Simplilearn",
      video_embed_id: "nU-IIXBWlS4",
      free_course_url: "https://learndigital.withgoogle.com/digitalgarage",
      badge: "100% Free • SEO & Ads",
      syllabus_highlights: ["Keyword research & Technical SEO", "Google Ads PPC & conversion tracking", "Social media growth & email funnels", "Google Analytics 4 (GA4) metrics"],
      suggested_videos: [
        {
          title: "Digital Marketing Full Course 2025 - 10 Hours of In-Depth Training",
          youtube_url: "https://www.youtube.com/watch?v=nU-IIXBWlS4",
          video_embed_id: "nU-IIXBWlS4",
          channel: "Simplilearn",
          duration: "5 hours 30 mins",
          topics: ["SEO keyword intent", "On-page vs Off-page SEO", "Pay-per-click bidding", "Audience retargeting"]
        }
      ]
    }
  ]
};

export const GLOBAL_FREE_COURSES_DIRECTORY: FreeCourseResource[] = [
  {
    id: "cs50x",
    title: "CS50x: Introduction to Computer Science",
    provider_or_channel: "Harvard University",
    platform: "Harvard CS50",
    youtube_url: "https://www.youtube.com/watch?v=8mAITcNt710",
    video_embed_id: "8mAITcNt710",
    direct_url: "https://cs50.harvard.edu/x/",
    duration_hours: 45,
    topics_covered: ["C", "Python", "SQL", "Data Structures", "Algorithms", "Web Development"],
    level: "Beginner",
    is_100_percent_free: true,
    certification_available: true,
    description: "Harvard University's legendary entry-level computer science course taught by David J. Malan. Completely free with problem sets and automated grading."
  },
  {
    id: "karpathy-nn",
    title: "Neural Networks: Zero to Hero",
    provider_or_channel: "Andrej Karpathy (Ex-Tesla AI Director / OpenAI)",
    platform: "YouTube",
    youtube_url: "https://www.youtube.com/watch?v=VMj-3S1tku0",
    video_embed_id: "VMj-3S1tku0",
    direct_url: "https://github.com/karpathy/nn-zero-to-hero",
    duration_hours: 20,
    topics_covered: ["Backpropagation", "PyTorch", "Building GPT from Scratch", "Transformers", "Tokenization"],
    level: "Intermediate",
    is_100_percent_free: true,
    certification_available: false,
    description: "The most intuitive, from-scratch deep learning video series explaining autograd engines and training large language models."
  },
  {
    id: "fcc-data-analysis",
    title: "Data Analysis with Python Certification",
    provider_or_channel: "freeCodeCamp.org",
    platform: "freeCodeCamp",
    youtube_url: "https://www.youtube.com/watch?v=LHBE6Q9XlzI",
    video_embed_id: "LHBE6Q9XlzI",
    direct_url: "https://www.freecodecamp.org/learn/data-analysis-with-python-v7/",
    duration_hours: 30,
    topics_covered: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Statistical Analysis"],
    level: "Beginner",
    is_100_percent_free: true,
    certification_available: true,
    description: "Learn essential data wrangling and exploratory data visualization with hands-on interactive coding projects on freeCodeCamp."
  },
  {
    id: "alex-analyst-bootcamp",
    title: "Complete Data Analyst Bootcamp Series",
    provider_or_channel: "Alex The Analyst",
    platform: "YouTube",
    youtube_url: "https://www.youtube.com/watch?v=rGx1QNdYzvs",
    video_embed_id: "rGx1QNdYzvs",
    direct_url: "https://www.youtube.com/playlist?list=PLUaB-1hjhk8H48Pj32z4GZgGWyylqv85f",
    duration_hours: 25,
    topics_covered: ["SQL Window Functions", "Advanced Excel Pivot Tables", "Tableau Dashboards", "Power BI"],
    level: "All Levels",
    is_100_percent_free: true,
    certification_available: false,
    description: "A comprehensive free video series covering every tool needed to land a high-paying data analyst job."
  },
  {
    id: "mit-missing-semester",
    title: "The Missing Semester of Your CS Education",
    provider_or_channel: "MIT CSAIL / OpenCourseWare",
    platform: "MIT OpenCourseWare",
    youtube_url: "https://www.youtube.com/watch?v=Z56Jmr9Z34Q",
    video_embed_id: "Z56Jmr9Z34Q",
    direct_url: "https://missing.csail.mit.edu/",
    duration_hours: 15,
    topics_covered: ["Command Line / Bash", "Git Internals", "Vim / Editors", "Data Wrangling", "Security & Cryptography"],
    level: "All Levels",
    is_100_percent_free: true,
    certification_available: false,
    description: "Practical engineering tools, shell mastery, profiling, and debugging that standard CS university degrees skip."
  },
  {
    id: "fcc-fullstack",
    title: "Full Stack Web Development (React, Node, SQL)",
    provider_or_channel: "freeCodeCamp.org",
    platform: "freeCodeCamp",
    youtube_url: "https://www.youtube.com/watch?v=nu_pCVPKzTk",
    video_embed_id: "nu_pCVPKzTk",
    direct_url: "https://www.freecodecamp.org/",
    duration_hours: 40,
    topics_covered: ["HTML/CSS", "JavaScript ES6+", "React", "Node.js", "Express", "PostgreSQL"],
    level: "Beginner",
    is_100_percent_free: true,
    certification_available: true,
    description: "Learn modern full-stack engineering with frontend React components, backend REST APIs, and database migrations."
  },
  {
    id: "stanford-cs224n",
    title: "CS224N: Natural Language Processing with Deep Learning",
    provider_or_channel: "Stanford University Online",
    platform: "YouTube",
    youtube_url: "https://www.youtube.com/watch?v=rmVRLeJRkl4",
    video_embed_id: "rmVRLeJRkl4",
    direct_url: "https://web.stanford.edu/class/cs224n/",
    duration_hours: 35,
    topics_covered: ["Word2Vec", "RNNs / LSTMs", "Self-Attention", "Transformers", "LLMs"],
    level: "Advanced",
    is_100_percent_free: true,
    certification_available: false,
    description: "Stanford's top tier natural language processing and modern LLM architecture video lectures by leading researchers."
  },
  {
    id: "techworld-nana-devops",
    title: "DevOps, Docker & Kubernetes Bootcamp",
    provider_or_channel: "TechWorld with Nana",
    platform: "YouTube",
    youtube_url: "https://www.youtube.com/watch?v=pg19Z8LL06w",
    video_embed_id: "pg19Z8LL06w",
    direct_url: "https://www.techworld-with-nana.com/",
    duration_hours: 18,
    topics_covered: ["Docker Containers", "Kubernetes Clusters", "CI/CD Pipelines", "Terraform IaC"],
    level: "Beginner",
    is_100_percent_free: true,
    certification_available: false,
    description: "Clear, beginner-friendly explanations of containerization, cluster orchestration, and continuous integration."
  }
];

export function getEducationProgramsForCareer(careerTitle: string, userBudget: string): EducationProgram[] {
  const isLowBudget = userBudget === "Low";
  const isMedBudget = userBudget === "Medium";

  // Check if we have tailored free courses and YouTube links for this career
  const customFreeCourses = CAREER_FREE_COURSES_MAP[careerTitle] || [
    {
      program_name: `Complete ${careerTitle} Masterclass & Free YouTube Curriculum`,
      provider: "freeCodeCamp.org / MIT OpenCourseWare",
      type: "Free YouTube Masterclass",
      duration_months: 2,
      cost: 0,
      mode: "Online",
      tradeoff: "100% Free & Self-Paced (High-quality curated community resources)",
      is_free: true,
      youtube_url: `https://www.youtube.com/results?search_query=${encodeURIComponent(careerTitle + " full course tutorial freeCodeCamp")}`,
      youtube_channel: "freeCodeCamp.org / MIT OpenCourseWare",
      free_course_url: "https://www.freecodecamp.org/",
      badge: "100% Free • YouTube & Community",
      syllabus_highlights: [
        `Core fundamentals and prerequisite skills for ${careerTitle}`,
        "Hands-on project development and code repositories",
        "Industry portfolio building and interview preparation"
      ],
      suggested_videos: [
        {
          title: `${careerTitle}: Comprehensive Beginner to Advanced Full Course`,
          youtube_url: `https://www.youtube.com/results?search_query=${encodeURIComponent(careerTitle + " full course tutorial")}`,
          channel: "freeCodeCamp.org",
          duration: "4 hours 30 mins",
          topics: ["Core concepts", "Tooling setup", "Hands-on projects", "Best practices"]
        },
        {
          title: `${careerTitle}: Practical Project & Portfolio Walkthrough`,
          youtube_url: `https://www.youtube.com/results?search_query=${encodeURIComponent(careerTitle + " project portfolio")}`,
          channel: "MIT OpenCourseWare",
          duration: "2 hours 15 mins",
          topics: ["Architecture design", "Real-world dataset / application", "Deployment"]
        }
      ]
    },
    {
      program_name: `OpenCourseWare & Academic Lectures in ${careerTitle}`,
      provider: "Harvard CS50 / MIT OCW",
      type: "Free OpenCourseWare",
      duration_months: 3,
      cost: 0,
      mode: "Online",
      tradeoff: "Zero-cost open academic lecture series from top universities",
      is_free: true,
      youtube_url: "https://www.youtube.com/@MITOpenCourseWare/videos",
      youtube_channel: "MIT OpenCourseWare",
      free_course_url: "https://ocw.mit.edu/",
      badge: "Free University OpenCourseWare",
      syllabus_highlights: [
        "Theoretical foundations and mathematical frameworks",
        "Problem sets, assignments, and exam review solutions"
      ],
      suggested_videos: [
        {
          title: `MIT OCW: Foundations and Mathematical Principles of ${careerTitle}`,
          youtube_url: "https://www.youtube.com/@MITOpenCourseWare/videos",
          channel: "MIT OpenCourseWare",
          duration: "1 hour 45 mins",
          topics: ["Theory & Algorithms", "Mathematical proofs", "Problem solving sessions"]
        }
      ]
    }
  ];

  // Standard paid/structured degree and certificate options
  const paidPrograms: EducationProgram[] = [
    {
      program_name: `Professional Certificate in ${careerTitle}`,
      provider: "Coursera / IBM / Google",
      type: "Online Certificate",
      duration_months: 4,
      cost: 299,
      mode: "Online",
      tradeoff: "Fast & low-cost industry credential (Financial aid available)",
      is_free: false,
      badge: "Industry Certificate",
      free_course_url: `https://www.coursera.org/search?query=${encodeURIComponent(careerTitle)}`,
      enrollment_url: `https://www.coursera.org/search?query=${encodeURIComponent(careerTitle)}`,
      prerequisites: ["Basic computer literacy", "Problem solving fundamentals", "10-15 hrs/week study dedication"],
      capstone_project: `End-to-end ${careerTitle} portfolio artifact evaluated by industry mentors`,
      syllabus_highlights: [
        `Foundations and industry-standard workflows for ${careerTitle}`,
        "Applied problem-solving and modern toolchains",
        "Comprehensive hands-on portfolio case study",
        "Industry certification exam preparation and review"
      ],
      detailed_syllabus: [
        {
          module_number: 1,
          title: "Module 1: Professional Foundations & Tooling",
          duration_weeks: "Weeks 1–3",
          description: `Master the fundamental concepts, software environment, and primary industry tools for ${careerTitle}.`,
          topics: ["Core terminology & principles", "Toolchain installation & Git environment", "Foundational project workflow"],
          key_project: "Development workspace configuration & baseline exercise"
        },
        {
          module_number: 2,
          title: "Module 2: Practical Techniques & Intermediate Scenarios",
          duration_weeks: "Weeks 4–7",
          description: "Build intermediate skills tackling real business scenarios and data sets.",
          topics: ["Core architecture & pipeline workflows", "State management & data manipulation", "Industry case study analysis"],
          key_project: "Applied solution addressing realistic client requirements"
        },
        {
          module_number: 3,
          title: "Module 3: Advanced Optimization & Best Practices",
          duration_weeks: "Weeks 8–12",
          description: "Explore optimization techniques, automated testing, security compliance, and performance tuning.",
          topics: ["Performance bottlenecks & refactoring", "Quality assurance & test coverage", "Enterprise production standards"],
          key_project: "Optimized and thoroughly tested deliverable"
        },
        {
          module_number: 4,
          title: "Module 4: Capstone Industry Portfolio Project",
          duration_weeks: "Weeks 13–16",
          description: `Synthesize all course content into a public-facing capstone project tailored for ${careerTitle} hiring managers.`,
          topics: ["Architecture documentation", "Production deployment", "Final review and certificate award"],
          key_project: `Comprehensive ${careerTitle} Capstone Showcase`
        }
      ]
    },
    {
      program_name: `Immersive Career Bootcamp in ${careerTitle}`,
      provider: "General Assembly / Springboard",
      type: "Bootcamp",
      duration_months: 6,
      cost: 8500,
      mode: "Hybrid",
      tradeoff: "Intensive 1-on-1 mentorship & job placement support",
      is_free: false,
      badge: "Mentored Bootcamp",
      free_course_url: "https://generalassemb.ly/",
      enrollment_url: "https://generalassemb.ly/",
      prerequisites: ["Pre-course orientation module", "Dedication of 25-40 hours weekly", "Pass intro aptitude interview"],
      capstone_project: `Commercial-grade team-built client system deployed to production`,
      syllabus_highlights: [
        "Live instructor-led lectures and daily coding labs",
        "Pair programming & agile team sprints",
        "Scalable system design and production deployments",
        "1-on-1 career coaching, resume reviews & mock tech interviews"
      ],
      detailed_syllabus: [
        {
          module_number: 1,
          title: "Module 1: Technical Immersion & Foundations",
          duration_weeks: "Weeks 1–6",
          description: "Intensive deep-dive into fundamental paradigms, modern languages, and daily coding labs.",
          topics: ["Language primitives & algorithm design", "Version control & terminal proficiency", "Test-driven development (TDD)"],
          key_project: "First solo sprint: Full functional prototype"
        },
        {
          module_number: 2,
          title: "Module 2: Full-Stack Architecture & Integration",
          duration_weeks: "Weeks 7–14",
          description: "Connect APIs, databases, client interfaces, and cloud services in agile teams.",
          topics: ["API engineering & asynchronous programming", "Database schemas & caching layers", "Agile scrum ceremonies"],
          key_project: "Collaborative two-person team product"
        },
        {
          module_number: 3,
          title: "Module 3: Enterprise Architecture & Cloud Deployment",
          duration_weeks: "Weeks 15–20",
          description: "Build robust systems with CI/CD, cloud containers, security audits, and monitoring.",
          topics: ["Containerization with Docker", "Cloud service hosting", "Security & authentication protocols"],
          key_project: "Enterprise micro-architecture with automated pipeline"
        },
        {
          module_number: 4,
          title: "Module 4: Client Capstone & Career Launch",
          duration_weeks: "Weeks 21–24",
          description: "Deliver a production-ready application for a real-world stakeholder and prepare for job interviews.",
          topics: ["Capstone presentation to employers", "Algorithm & data structures review", "Whiteboard & behavioral interview practice"],
          key_project: "Employer-facing Capstone Project"
        }
      ]
    },
    {
      program_name: `B.S. / M.S. Specialization Degree in ${careerTitle}`,
      provider: "State University Online / WGU",
      type: "Degree Program",
      duration_months: 18,
      cost: 16000,
      mode: "Online",
      tradeoff: "Comprehensive academic diploma and accredited degree",
      is_free: false,
      badge: "Accredited Degree",
      free_course_url: "https://www.wgu.edu/",
      enrollment_url: "https://www.wgu.edu/",
      prerequisites: ["High school diploma or completed Associate/Bachelor degree", "Transcript submission", "Standard academic enrollment"],
      capstone_project: `Faculty-mentored formal thesis or comprehensive applied research paper`,
      syllabus_highlights: [
        "Accredited higher-education university academic coursework",
        "Theoretical computation, mathematics, and discrete structures",
        "Database architectures, operating systems, and computer networks",
        "Faculty-supervised academic thesis or capstone dissertation"
      ],
      detailed_syllabus: [
        {
          module_number: 1,
          title: "Term 1: Core Computational Theory & Mathematics",
          duration_weeks: "Months 1–4",
          description: "Rigorous theoretical foundations in mathematics, computational logic, and algorithm analysis.",
          topics: ["Discrete mathematics & linear algebra", "Data structures & computational complexity", "Computer architecture principles"],
          key_project: "Formal algorithmic performance analysis paper"
        },
        {
          module_number: 2,
          title: "Term 2: Software Engineering & Systems",
          duration_weeks: "Months 5–9",
          description: "Deep study of operating system internals, database management, and concurrent systems.",
          topics: ["Relational & distributed database engines", "Operating systems & networking protocols", "Software development lifecycle"],
          key_project: "Distributed multi-node database application"
        },
        {
          module_number: 3,
          title: "Term 3: Advanced Domain Specialization",
          duration_weeks: "Months 10–14",
          description: `Specialized upper-level electives in ${careerTitle}, modern architectures, and emerging technologies.`,
          topics: [`Advanced ${careerTitle} techniques`, "System security & ethics", "High-performance computing"],
          key_project: "Specialization practicum and faculty review"
        },
        {
          module_number: 4,
          title: "Term 4: Academic Capstone Dissertation",
          duration_weeks: "Months 15–18",
          description: "Complete and publicly defend an original research paper or complex software system.",
          topics: ["Original empirical research / implementation", "Peer review & academic committee defense", "Degree completion"],
          key_project: "Master/Bachelor Degree Capstone Thesis"
        }
      ]
    }
  ];

  // Always lead with Free courses & YouTube tutorials at the top!
  if (isLowBudget) {
    return [...customFreeCourses, paidPrograms[0]];
  } else if (isMedBudget) {
    return [...customFreeCourses, paidPrograms[0], paidPrograms[1]];
  }

  return [...customFreeCourses, ...paidPrograms];
}
