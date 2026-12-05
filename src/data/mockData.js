export const mockUser = {
  name: "Piyush",
  tier: "Tier-1 Placement Track",
  isPremium: true,
  gamification: {
    level: 5,
    xp: 850,
    nextLevelXp: 1000,
    streakDays: 6,
    totalPracticeMins: 145,
    coins: 340,
  },
  skills: [
    { label: "Pronunciation", percentage: 78, color: "#38bdf8" },
    { label: "Grammar", percentage: 64, color: "#f43f5e" },
    { label: "Fluency", percentage: 82, color: "#10b981" },
    { label: "Vocabulary", percentage: 71, color: "#a855f7" },
    { label: "Confidence", percentage: 85, color: "#f59e0b" },
  ],
  weakTopics: [
    { topic: "Subject-Verb Agreement", accuracy: 58 },
    { topic: "Intonation and Stress", accuracy: 65 },
    { topic: "Word-End Pronunciations", accuracy: 70 },
    { topic: "Vocabulary Precision", accuracy: 74 },
  ],
  recentMocks: [
    { id: 1, company: "TCS", date: "28 Nov 2026", score: 82, feedback: "Strong fluency; minor pauses in extempore." },
    { id: 2, company: "Accenture", date: "25 Nov 2026", score: 74, feedback: "Work on subject-verb agreement in grammar." },
  ],
  achievements: [
    { title: "Streak Starter", desc: "3-day practice streak", unlocked: true },
    { title: "Habit Builder", desc: "7-day practice streak", unlocked: false },
    { title: "First Ascent", desc: "Completed first mock test", unlocked: true },
  ]
};

export const practicePrompts = {
  "Read Aloud": [
    "Cloud computing enables organizations to scale infrastructure dynamically while optimizing operational expenditure and maintaining high availability across global regions.",
    "Effective cross-functional collaboration requires transparent communication, agile sprint planning, and constructive feedback during code reviews."
  ],
  "Listen and Repeat": [
    "Please ensure all API endpoints are thoroughly documented before deploying to production.",
    "Our client requested a detailed timeline for the database migration by Friday afternoon."
  ],
  "Short Questions": [
    "Your teammate misses a critical deadline just before a client demo. How do you handle the situation?",
    "Describe a time when you had to quickly learn a new technology to solve a bug."
  ],
  "Grammar Core Checks": [
    {
      incorrect: "Neither the project manager nor the developers was aware of the server downtime.",
      correct: "Neither the project manager nor the developers were aware of the server downtime.",
      rule: "Subject-Verb Agreement: With 'neither...nor', the verb agrees with the nearer plural subject ('developers')."
    },
    {
      incorrect: "She has been working on this microservice architecture since three months.",
      correct: "She has been working on this microservice architecture for three months.",
      rule: "Prepositions of Time: Use 'for' with a duration of time ('three months'), and 'since' with a specific starting point."
    }
  ],
  "Extempore Free Speech": [
    "Should remote work remain permanent for software engineers, or is hybrid better?",
    "How will Generative AI change entry-level software engineering roles in the next 3 years?"
  ]
};

export const companySimulators = {
  TCS: {
    name: "TCS National Qualifier Test (Communication)",
    durationMins: 15,
    totalRounds: 12,
    rounds: [
      { type: "Read Aloud", prompt: "Tata Consultancy Services leverages cloud-native architectures to accelerate digital transformation for global enterprises." },
      { type: "Listen and Repeat", prompt: "Please confirm the deployment schedule with the client before Friday evening." },
      { type: "Oral Verbal", prompt: "How do you prioritize tasks when multiple urgent bugs are assigned to you?" },
      { type: "Correct Sentence", prompt: "Each of the team members have submitted their weekly status report." },
      { type: "Extempore", prompt: "Role of Automation and AI in IT Service Companies." }
    ]
  },
  Accenture: {
    name: "Accenture Communication Assessment",
    durationMins: 20,
    totalRounds: 14,
    rounds: [
      { type: "Read Aloud", prompt: "Innovation at the intersection of business and technology drives sustainable value for modern organizations." },
      { type: "Listen and Repeat", prompt: "The cross-functional sprint review has been rescheduled to ten o'clock tomorrow." },
      { type: "Oral Verbal", prompt: "Describe a situation where clear communication prevented a misunderstanding in a team." },
      { type: "Correct Sentence", prompt: "The manager, along with his associates, are attending the global summit." },
      { type: "Extempore", prompt: "Why continuous upskilling is essential for freshers in the tech industry." }
    ]
  },
  Wipro: {
    name: "Wipro Elite Communication Round",
    durationMins: 12,
    totalRounds: 10,
    rounds: [
      { type: "Read Aloud", prompt: "Cybersecurity resilience and zero-trust frameworks are critical priorities for modern digital infrastructure." },
      { type: "Listen and Repeat", prompt: "Kindly attach the updated test cases to the Jira ticket after verification." },
      { type: "Correct Sentence", prompt: "Neither the server nor the backup nodes was responding after the update." },
      { type: "Extempore", prompt: "Work-life balance in hybrid work environments." }
    ]
  },
  Capgemini: {
    name: "Capgemini Exceller Communication Test",
    durationMins: 15,
    totalRounds: 12,
    rounds: [
      { type: "Read Aloud", prompt: "Agile engineering practices empower teams to deliver high-quality software increments rapidly and reliably." },
      { type: "Listen and Repeat", prompt: "We need to optimize the database queries to reduce API response latency." },
      { type: "Oral Verbal", prompt: "What steps do you take to ensure your code is clean and maintainable?" },
      { type: "Extempore", prompt: "Impact of Green Computing on modern data centers." }
    ]
  },
  Cognizant: {
    name: "Cognizant GenC Communication Assessment",
    durationMins: 15,
    totalRounds: 12,
    rounds: [
      { type: "Read Aloud", prompt: "Data-driven decision making helps enterprises anticipate customer needs and streamline operations." },
      { type: "Listen and Repeat", prompt: "All interns must complete the information security compliance training this week." },
      { type: "Correct Sentence", prompt: "She is one of the developers who has contributed to the open-source library." },
      { type: "Extempore", prompt: "Future of FinTech and digital payments in India." }
    ]
  },
  Infosys: {
    name: "Infosys Campus Recruitment Communication Round",
    durationMins: 15,
    totalRounds: 12,
    rounds: [
      { type: "Read Aloud", prompt: "Continuous learning and adaptability remain the core pillars of a successful software engineering career." },
      { type: "Listen and Repeat", prompt: "The production release went smoothly without any customer-facing downtime." },
      { type: "Oral Verbal", prompt: "Tell me about a project where you worked as part of a team." },
      { type: "Extempore", prompt: "How technology can improve rural education in India." }
    ]
  }
};