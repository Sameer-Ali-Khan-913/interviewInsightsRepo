import { InterviewExperience, User } from '../types';

export const SEED_USERS: User[] = [
  {
    id: 'u-sameer',
    username: 'sameer',
    name: 'Sameer Ali',
  },
  {
    id: 'u-priya',
    username: 'priya_k',
    name: 'Priya Sharma',
  },
  {
    id: 'u-rahul',
    username: 'rahul_v',
    name: 'Rahul Verma',
  },
  {
    id: 'u-ananya',
    username: 'ananya_m',
    name: 'Ananya Mukherjee',
  },
  {
    id: 'u-vikram',
    username: 'vikram_s',
    name: 'Vikram Singh',
  }
];

export const SEED_EXPERIENCES: InterviewExperience[] = [
  // -------------------------------------------------------------------
  // CATEGORY 1: IT (5 Experiences)
  // -------------------------------------------------------------------
  {
    id: 'exp-it-1',
    userId: 'u-sameer',
    userName: 'Sameer Ali (B.Tech CSE)',
    companyName: 'TCS',
    role: 'NQT (Digital) Fresher',
    industryCategory: 'IT',
    candidateBackground: 'Final-year B.Tech CSE student (KL University)',
    salary: '7.2 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Online Aptitude + Coding Test',
        description: 'Comprehensive online assessment covering quantitative aptitude, logical reasoning, verbal ability, and 2 hands-on coding problems.',
        questionsAsked: [
          'Quantitative reasoning: Time & Work, Speed & Distance shortcuts',
          'Coding Problem 1: Find the longest subarray with sum equal to k (Arrays/Hashing)',
          'Coding Problem 2: String manipulation & character frequency count'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Technical Interview',
        description: 'In-person interview at campus placement drive. Deep dive into OOP fundamentals, exception handling, and full project walkthrough.',
        questionsAsked: [
          'Explain all four OOP pillars (Inheritance, Polymorphism, Encapsulation, Abstraction) with real code examples',
          'Difference between Abstract Classes and Interfaces in Java',
          'Walkthrough of your final year project architecture: Why did you choose React/Express over traditional stack?',
          'How does exception handling work and what happens in try-catch-finally blocks?'
        ]
      },
      {
        id: 'r3',
        roundName: 'Round 3: HR Interview',
        description: 'Standard cultural fit and motivation interview to assess communication skills and flexibility.',
        questionsAsked: [
          'Are you comfortable relocating to any TCS location across India?',
          'Tell me about a time you faced conflict during a group project and how you resolved it.'
        ]
      }
    ],
    prepTips: 'Practice OOP concepts until you can write them out from scratch; be ready to explain your own project in depth — interviewers dig into "why" decisions were made; practice aptitude shortcuts.',
    difficultyRating: 3,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Structured 3-month onboarding training at TCS ILP Trivandrum',
      'Strong job stability and predictable corporate growth',
      'Internal project mobility through learning badges'
    ],
    pros: [
      'Top-notch structured onboarding and training program for freshers',
      'High job security and supportive peer community'
    ],
    cons: [
      'Yearly appraisal percentage is modest compared to tier-1 startups',
      'Initial domain allocation depends on business unit requirements'
    ],
    aiSummary: 'TCS NQT Digital provides a reliable entryway for CSE freshers. The process tests core OOP theory, project architecture, and aptitude. Post-joining reality offers top-tier job security and foundational learning.',
    isVerified: true,
    createdAt: '2026-06-15T10:00:00.000Z',
    helpfulCount: 42
  },
  {
    id: 'exp-it-2',
    userId: 'u-priya',
    userName: 'Priya Sharma (B.Tech IT)',
    companyName: 'Infosys',
    role: 'Specialist Programmer (SP Track)',
    industryCategory: 'IT',
    candidateBackground: 'Final-year B.Tech CSE student',
    salary: '9.5 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: HackWithInfy / SP Assessment',
        description: '3 competitive programming problems on dynamic programming, graph algorithms, and greedy strategies.',
        questionsAsked: [
          'DP Problem: Coin change variation with dynamic weight bounds',
          'Graph Problem: Shortest path in weighted grid with obstacle removal'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: System & DSA Tech Round',
        description: '1-on-1 online technical interview focusing on algorithm optimization and DBMS indexing.',
        questionsAsked: [
          'Optimize O(N^2) solution to O(N log N) using divide and conquer',
          'Explain B-Trees vs B+ Trees in MySQL indexing'
        ]
      }
    ],
    prepTips: 'HackWithInfy demands solid dynamic programming and graph fundamentals. Practice on LeetCode Medium/Hard problems under timed conditions.',
    difficultyRating: 4,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Mysore Global Education Centre training campus experience',
      'Elevated pay band compared to generic SE role',
      'Access to Infosys Lex continuous learning platform'
    ],
    pros: [
      'Substantially higher starting package for freshers',
      'World-class training facilities at Mysore'
    ],
    cons: [
      'High expectations and benchmark cutoffs during training evaluation'
    ],
    aiSummary: 'Infosys SP track is a high-reward path for competitive coders. Expect rigorous DP and Graph problems in the screening rounds. Post-joining training in Mysore is top tier.',
    isVerified: true,
    createdAt: '2026-07-02T14:30:00.000Z',
    helpfulCount: 31
  },
  {
    id: 'exp-it-3',
    userId: 'u-rahul',
    userName: 'Rahul Verma (B.Tech ECE)',
    companyName: 'Wipro',
    role: 'Project Engineer (NLTH)',
    industryCategory: 'IT',
    candidateBackground: 'ECE graduate transitioning to IT software development',
    salary: '4.5 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Elite NTH Online Test',
        description: 'Automated test measuring quantitative ability, logical reasoning, essay writing, and basic coding.',
        questionsAsked: [
          'Basic String Reversal & Palindrome check',
          'Logical reasoning puzzles and blood relations'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Technical + HR Combined',
        description: '30-minute virtual session testing C/C++ basics, SQL queries, and flexibility.',
        questionsAsked: [
          'Write SQL query to find 2nd highest salary using Subquery',
          'Difference between call by value and call by reference in C'
        ]
      }
    ],
    prepTips: 'Non-CS students should focus heavily on SQL joins, subqueries, and C/C++ memory management basics.',
    difficultyRating: 2,
    outcome: 'Selected',
    verdict: 'Mixed',
    benefits: [
      'Good opportunity for non-CS students to break into tech industry',
      'Option for higher education sponsorship (M.Tech programs)'
    ],
    pros: [
      'Welcoming entry door for non-CS branches',
      'Friendly workplace culture and team support'
    ],
    cons: [
      'Starting CTC is lower than industry product averages',
      'Project release requests can take multiple approvals'
    ],
    aiSummary: 'Wipro NLTH is beginner-friendly, particularly for non-CS graduates. Assessment focuses on basic C coding and SQL. Work culture is friendly, though starting pay is modest.',
    isVerified: false,
    createdAt: '2026-07-10T11:00:00.000Z',
    helpfulCount: 19
  },
  {
    id: 'exp-it-4',
    userId: 'u-ananya',
    userName: 'Ananya M. (M.Tech Software)',
    companyName: 'Accenture',
    role: 'Advanced Application Engineering Analyst',
    industryCategory: 'IT',
    candidateBackground: 'M.Tech Software Engineering',
    salary: '6.5 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Cognitive & Technical Assessment',
        description: '90-minute online test assessing verbal, analytical, pseudo-code logic, and cloud fundamentals.',
        questionsAsked: [
          'Pseudo-code output tracing with recursive functions',
          'Cloud computing deployment model questions (IaaS vs PaaS vs SaaS)'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Communication Assessment',
        description: 'AI-monitored speech evaluation assessing pronunciation, fluency, and listening comprehension.',
        questionsAsked: [
          'Read aloud passage and summarize a 2-minute audio scenario'
        ]
      },
      {
        id: 'r3',
        roundName: 'Round 3: One-on-One Interview',
        description: 'Behavioral and project-focused interview assessing Agile teamwork and problem-solving.',
        questionsAsked: [
          'Explain an Agile sprint bottleneck you resolved during your internship'
        ]
      }
    ],
    prepTips: 'Pay attention to pseudo-code output questions and ensure your microphone is high quality for the AI speech assessment.',
    difficultyRating: 3,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Flexible hybrid work options (2 days office / 3 days WFH)',
      'Upward mobility through internal skill certification tracks',
      'Comprehensive wellness and insurance coverage'
    ],
    pros: [
      'Modern hybrid work culture and great office amenities',
      'Structured career level progression'
    ],
    cons: [
      'Bench period management can be stressful if project demand drops'
    ],
    aiSummary: 'Accenture offers a well-balanced hybrid workplace for software analysts. Process tests pseudo-code, cloud concepts, and English communication fluency.',
    isVerified: true,
    createdAt: '2026-07-22T09:15:00.000Z',
    helpfulCount: 25
  },
  {
    id: 'exp-it-5',
    userId: 'u-vikram',
    userName: 'Vikram S. (B.Tech CSE)',
    companyName: 'Amazon',
    role: 'Software Development Engineer (SDE-1)',
    industryCategory: 'IT',
    candidateBackground: 'B.Tech CSE with 6 months internship experience',
    salary: '28 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Online Assessment (OA)',
        description: '2 DSA coding questions (Medium/Hard) + Work Simulation & Leadership Principles assessment.',
        questionsAsked: [
          'Reorganize String so no two adjacent characters are identical (Priority Queue / Greedy)',
          'Subtree of Another Tree with custom memory constraint'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Technical Interview 1',
        description: 'Data structures & algorithms focusing on trees, graphs, and space complexity.',
        questionsAsked: [
          'Lowest Common Ancestor in Binary Tree with parent pointers',
          'Explain Amazon Leadership Principle: Customer Obsession with a real example'
        ]
      },
      {
        id: 'r3',
        roundName: 'Round 3: Bar Raiser Interview',
        description: 'High-bar round evaluating system design basics, edge case handling, and Amazon Leadership Principles.',
        questionsAsked: [
          'Design an In-Memory Key-Value Store with TTL expiration',
          'Describe a time you disagreed with a senior engineer and how you used data to persuade them'
        ]
      }
    ],
    prepTips: 'Do not neglect Amazon Leadership Principles — every answer must use the STAR method (Situation, Task, Action, Result). Master LeetCode Medium/Hard topic tags.',
    difficultyRating: 5,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Industry-leading compensation & RSU stock grants',
      'High ownership over production microservices serving millions',
      'Fast-paced technical learning environment'
    ],
    pros: [
      'Unmatched compensation package and brand equity on resume',
      'Direct ownership of large-scale distributed systems'
    ],
    cons: [
      'On-call pager duty rotations can be demanding during peak shopping events',
      'High performance bar and tight sprint deadlines'
    ],
    aiSummary: 'Amazon SDE-1 is a high-bar, top-tier compensation role. Requires mastery of LeetCode DSA and deep alignment with Amazon Leadership Principles (STAR format). High-growth environment.',
    isVerified: true,
    createdAt: '2026-08-01T15:00:00.000Z',
    helpfulCount: 68
  },

  // -------------------------------------------------------------------
  // CATEGORY 2: Non-IT (4 Experiences)
  // -------------------------------------------------------------------
  {
    id: 'exp-nonit-1',
    userId: 'u-ananya',
    userName: 'Megha Rao (BA Mass Comm)',
    companyName: 'Ogilvy',
    role: 'Associate Copywriter & Content Strategist',
    industryCategory: 'Non-IT',
    candidateBackground: 'Mass Communication graduate with digital marketing portfolio',
    salary: '5.2 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Portfolio & Creative Deck Review',
        description: 'Presentation of 3 brand campaign concepts, tagline copy samples, and social media pitch decks.',
        questionsAsked: [
          'Pitch a 30-second campaign angle for a sustainable footwear brand targeting Gen-Z',
          'How do you adjust tone of voice between a B2B LinkedIn article and an Instagram Reel script?'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Live Copywriting Challenge',
        description: 'Timed 1-hour exercise to write headline options, press releases, and ad scripts for a launch event.',
        questionsAsked: [
          'Write 5 catchy punchlines for a zero-sugar energy drink'
        ]
      }
    ],
    prepTips: 'Build a crisp online portfolio highlighting real campaign metrics or spec campaigns. Be ready to explain the strategic strategy behind your copy choices.',
    difficultyRating: 3,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Vibrant creative atmosphere working with global iconic brands',
      'Mentorship from industry award-winning creative directors',
      'Casual dress code and modern creative agency studio'
    ],
    pros: [
      'Fast-paced creative exposure and high portfolio impact',
      'Collaborative and energetic team environment'
    ],
    cons: [
      'Tight client submission deadlines before campaign pitch days'
    ],
    aiSummary: 'Ogilvy offers prime creative advertising exposure. Candidates are judged on live copywriting agility and portfolio strategy. Great launchpad for marketing professionals.',
    isVerified: true,
    createdAt: '2026-07-05T12:00:00.000Z',
    helpfulCount: 22
  },
  {
    id: 'exp-nonit-2',
    userId: 'u-priya',
    userName: 'Karan Shah (BBA HR)',
    companyName: 'Zomato',
    role: 'Talent Acquisition Associate',
    industryCategory: 'Non-IT',
    candidateBackground: 'BBA HR with internship in campus recruitment drives',
    salary: '6.0 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Sourcing Case Study',
        description: 'Case analysis on closing 15 niche roles in 30 days using LinkedIn Recruiter and Boolean search.',
        questionsAsked: [
          'Construct complex Boolean search strings for senior logistics operations managers in Tier-2 cities',
          'How do you minimize offer drop-out rates among candidates?'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Cultural Fit & VP Interview',
        description: 'High-energy behavioral interview focused on speed, hustle, and stakeholder negotiation.',
        questionsAsked: [
          'How do you handle a hiring manager demanding unrealistic skill profiles within a tight budget?'
        ]
      }
    ],
    prepTips: 'Demonstrate data-driven sourcing techniques (funnel conversion rates, time-to-hire metrics). Zomato values speed and ownership.',
    difficultyRating: 3,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Free gourmet meals and snacks at HQ',
      'Energetic startup culture with flat hierarchy',
      'Employee discount perks and health insurance'
    ],
    pros: [
      'High agency, fast decision-making, and zero corporate red tape',
      'Great peer network and fun work atmosphere'
    ],
    cons: [
      'Fast-paced target expectations during high-volume hiring sprints'
    ],
    aiSummary: 'Zomato TA team operates at ultra-fast startup speed. Interview evaluates Boolean sourcing mastery and candidate conversion strategies. High-energy culture with great perks.',
    isVerified: true,
    createdAt: '2026-07-14T16:45:00.000Z',
    helpfulCount: 17
  },
  {
    id: 'exp-nonit-3',
    userId: 'u-rahul',
    userName: 'Siddharth P. (B.Com)',
    companyName: 'Deloitte USI',
    role: 'Tax & Compliance Analyst',
    industryCategory: 'Non-IT',
    candidateBackground: 'B.Com graduate with foundation in US Corporate Taxation',
    salary: '5.8 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Accounting & Tax Assessment',
        description: 'Multiple choice test on US federal tax principles, corporate balance sheet adjustments, and auditing basics.',
        questionsAsked: [
          'Differentiate between GAAP accounting income and taxable income (Book vs Tax differences)',
          'Explain Schedule M-1 adjustments'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Managerial Interview',
        description: 'Technical discussion on US 1040/1120 tax return preparation and attention to detail under pressure.',
        questionsAsked: [
          'Walk through depreciation calculation under MACRS vs Straight Line'
        ]
      }
    ],
    prepTips: 'Review basic US tax terms (MACRS, Form 1040/1120) and standard accounting journal entries thoroughly.',
    difficultyRating: 3,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Prestigious Big-4 global brand value on resume',
      'Structured professional development & CPA/EA exam support',
      'Catered transport facilities and health benefits'
    ],
    pros: [
      'Excellent corporate training and professional grooming',
      'Strong international mobility prospects'
    ],
    cons: [
      'Busy tax season (Jan–April) involves long working hours'
    ],
    aiSummary: 'Deloitte USI Tax Analyst provides Big-4 corporate pedigree. Process tests US tax accounting basics and attention to detail. Busy season demands extra hours, but career growth is strong.',
    isVerified: true,
    createdAt: '2026-07-28T10:30:00.000Z',
    helpfulCount: 28
  },
  {
    id: 'exp-nonit-4',
    userId: 'u-vikram',
    userName: 'Sneha K. (B.Sc Hospitality)',
    companyName: 'Taj Hotels (IHCL)',
    role: 'Management Trainee - Hotel Operations',
    industryCategory: 'Non-IT',
    candidateBackground: 'Hospitality Management Graduate',
    salary: '4.8 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Group Discussion & Service Simulation',
        description: 'Group case study handling high-VIP guest service recovery scenarios and luxury hospitality standards.',
        questionsAsked: [
          'How do you handle a double-booked presidential suite during peak holiday season?'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: General Manager Panel Interview',
        description: 'Rigorous assessment of personal grooming, emotional intelligence, and crisis management.',
        questionsAsked: [
          'Why Taj over other luxury international chains? What does "Tajness" mean to you?'
        ]
      }
    ],
    prepTips: 'Impeccable grooming, posture, and calm demeanor are mandatory. Prepare detailed answers on luxury service principles.',
    difficultyRating: 4,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'World-famous Taj hospitality training and luxury property stays',
      'Subsidized staff accommodation and duty meals',
      'Fast-track path to Assistant Department Manager within 18 months'
    ],
    pros: [
      'Gold standard brand reputation in global hospitality',
      'Extensive leadership development path'
    ],
    cons: [
      'Long standing shift hours on holidays and weekend peak times'
    ],
    aiSummary: 'Taj IHCL Management Trainee program is the gold standard in luxury hospitality. Interview tests crisis management and emotional intelligence. Long hours during holidays, but prestige is unmatched.',
    isVerified: false,
    createdAt: '2026-08-03T14:15:00.000Z',
    helpfulCount: 12
  },

  // -------------------------------------------------------------------
  // CATEGORY 3: Medical/Healthcare (4 Experiences)
  // -------------------------------------------------------------------
  {
    id: 'exp-med-1',
    userId: 'u-priya',
    userName: 'Ananya Roy (B.Sc Nursing)',
    companyName: 'Apollo Hospitals',
    role: 'Clinical Systems Specialist',
    industryCategory: 'Medical/Healthcare',
    candidateBackground: 'Healthcare Informatics Specialist with Nursing background',
    salary: '5.5 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Electronic Health Records (EHR) Walkthrough',
        description: 'Practical test on medical workflow digitization and patient data compliance (HIPAA / DISHA standards).',
        questionsAsked: [
          'How do you bridge communication gaps between doctors and hospital IT software teams?',
          'What are the key patient data privacy protocols during EHR migration?'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Medical Superintendent Panel',
        description: 'Panel evaluation on ICU workflow optimization and clinical data accuracy.',
        questionsAsked: [
          'Describe how automated vitals alerts reduce response time in emergency wards.'
        ]
      }
    ],
    prepTips: 'Highlight both clinical patient care understanding and health software workflows.',
    difficultyRating: 2,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Free comprehensive health insurance for self and family',
      'Fulfilling impact directly improving patient care efficiency',
      'Subsidized outpatient pharmacy discounts'
    ],
    pros: [
      'Meaningful clinical tech impact and respectful medical environment',
      'Great healthcare benefits package'
    ],
    cons: [
      'On-call emergency IT support rotations during hospital software upgrades'
    ],
    aiSummary: 'Apollo Hospitals Clinical Systems role bridges medical care and software systems. Great medical benefits and direct clinical impact.',
    isVerified: true,
    createdAt: '2026-08-01T16:20:00.000Z',
    helpfulCount: 15
  },
  {
    id: 'exp-med-2',
    userId: 'u-sameer',
    userName: 'Dr. Ramesh Iyer (MBBS, DNB)',
    companyName: 'Fortis Healthcare',
    role: 'Resident Medical Officer (Emergency Care)',
    industryCategory: 'Medical/Healthcare',
    candidateBackground: 'MBBS with 1 year rotatory internship',
    salary: '11.0 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Clinical Case OSCE & Triage Assessment',
        description: 'Practical scenario evaluation testing ACLS/ATLS emergency resuscitation protocols and acute triage decision making.',
        questionsAsked: [
          'Walk through immediate STEMI management protocol in ER within golden hour',
          'Differentiate acute anaphylaxis from septic shock management in trauma bay'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Medical Director Interview',
        description: 'Discussion on patient communication under high-stress emergency conditions and medicolegal compliance.',
        questionsAsked: [
          'How do you handle breaking bad news to grieving families in trauma cases?'
        ]
      }
    ],
    prepTips: 'Revise ACLS guidelines, emergency drug dosages, and ECG interpretation under timed pressure.',
    difficultyRating: 4,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'High clinical exposure to complex tertiary care emergency cases',
      'Sponsorship for specialized trauma workshops & certifications',
      'Subsidized doctor accommodation near hospital campus'
    ],
    pros: [
      'Incredible clinical exposure and emergency decision-making speed',
      'Supportive senior consultant doctors'
    ],
    cons: [
      'Night shift rotations and unpredictable trauma call volumes'
    ],
    aiSummary: 'Fortis Emergency Resident role offers intense clinical exposure to tertiary care trauma cases. Requires ACLS mastery and emergency triage speed.',
    isVerified: true,
    createdAt: '2026-07-19T08:30:00.000Z',
    helpfulCount: 26
  },
  {
    id: 'exp-med-3',
    userId: 'u-ananya',
    userName: 'Divya M. (B.Pharm)',
    companyName: 'Sun Pharma',
    role: 'Quality Assurance Executive (Formulations)',
    industryCategory: 'Medical/Healthcare',
    candidateBackground: 'B.Pharm Graduate',
    salary: '4.8 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Pharma QA & US-FDA Compliance Test',
        description: 'Technical paper on Good Manufacturing Practices (cGMP), HPLC validation, and cleanroom classification.',
        questionsAsked: [
          'What are the 21 CFR Part 11 requirements for electronic batch records?',
          'Explain Out of Specification (OOS) investigation steps in pharma manufacturing'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Plant QA Manager Technical Interview',
        description: 'In-depth interview on tablet dissolution testing, stability studies, and regulatory audit prep.',
        questionsAsked: [
          'Difference between IQ, OQ, and PQ validation protocols in pharmaceutical machinery'
        ]
      }
    ],
    prepTips: 'Memorize cGMP guidelines, ICH stability zones, and OOS handling protocols. Audit readiness knowledge is key.',
    difficultyRating: 3,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Strong exposure to US-FDA inspected manufacturing facilities',
      'Transportation and subsidized plant cafeteria',
      'Clear technical promotion ladder in pharma QA'
    ],
    pros: [
      'High quality standards and systematic manufacturing discipline',
      'Respected pharma brand on resume'
    ],
    cons: [
      'Strict cleanroom gowning and high documentation rigor every shift'
    ],
    aiSummary: 'Sun Pharma QA Executive role provides top cGMP & US-FDA regulatory compliance experience. Rigorous technical evaluation on HPLC and OOS protocols.',
    isVerified: true,
    createdAt: '2026-07-12T13:10:00.000Z',
    helpfulCount: 18
  },
  {
    id: 'exp-med-4',
    userId: 'u-rahul',
    userName: 'Nitin B. (B.Tech Biotech)',
    companyName: 'Dr. Reddy\'s Laboratories',
    role: 'Bioprocess Research Associate',
    industryCategory: 'Medical/Healthcare',
    candidateBackground: 'M.Sc Biotechnology / Bioprocess Engineering',
    salary: '6.2 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: R&D Technical Screening',
        description: 'Technical evaluation on monoclonal antibody production, upstream fermentation, and bioreactor scaling.',
        questionsAsked: [
          'Explain mass transfer coefficient (kLa) optimization in 500L bioreactors',
          'Downstream purification steps using Protein-A affinity chromatography'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Principal Scientist Interview',
        description: 'Presentation on master thesis research project and bioprocess yield optimization.',
        questionsAsked: [
          'How do you troubleshoot CHO cell culture viability drops during fed-batch fermentation?'
        ]
      }
    ],
    prepTips: 'Be ready to defend every parameter of your thesis project. Master bioreactor kinetic calculations.',
    difficultyRating: 4,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'State-of-the-art biologics R&D laboratory equipment',
      'Publication encouragement and patent filing incentives',
      'Health insurance and wellness programs'
    ],
    pros: [
      'Cutting-edge biosimilars R&D culture',
      'High learning curve under senior scientists'
    ],
    cons: [
      'Long incubation timelines mean slow feedback loops on experimental trials'
    ],
    aiSummary: 'Dr. Reddy\'s Bioprocess associate role is ideal for biotech researchers. Requires deep understanding of bioreactor kinetics and downstream chromatography.',
    isVerified: false,
    createdAt: '2026-07-29T11:20:00.000Z',
    helpfulCount: 14
  },

  // -------------------------------------------------------------------
  // CATEGORY 4: Government/PSU (4 Experiences)
  // -------------------------------------------------------------------
  {
    id: 'exp-psu-1',
    userId: 'u-rahul',
    userName: 'Rahul Verma (B.Tech ME - GATE Top 200)',
    companyName: 'ONGC',
    role: 'Assistant Executive Engineer (AEE - Mechanical)',
    industryCategory: 'Government/PSU',
    candidateBackground: 'GATE Mechanical qualified candidate with rank 184',
    salary: '18.5 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: GATE Score Shortlisting',
        description: 'Direct shortlisting based on GATE score percentile (1:5 ratio called for interview).',
        questionsAsked: [
          'Valid GATE Mechanical score card verification'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: ONGC Executive Selection Panel',
        description: 'Panel of 5 senior ONGC Chief Engineers assessing offshore platform machinery, pumps, and fluid dynamics.',
        questionsAsked: [
          'Explain Net Positive Suction Head (NPSH) requirements for centrifugal pumps on offshore crude oil rigs',
          'How do gas turbines handle variable offshore gas pressure fluctuating conditions?',
          'Why do you want to join ONGC over higher studies or private MNCs?'
        ]
      }
    ],
    prepTips: 'Revise core GATE mechanical topics with emphasis on pumps, compressors, and thermodynamics. Stay confident during panel probing.',
    difficultyRating: 4,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Maharatna PSU perks: Company accommodation, medical for parents, & DA allowances',
      '14-day ON / 14-day OFF offshore operational shift schedule',
      'Immense job security and executive social prestige'
    ],
    pros: [
      'Top tier Maharatna compensation and complete job security',
      '14-day offshore rotational shift provides 14 continuous days off'
    ],
    cons: [
      'Offshore rig life involves strict safety isolation from urban locations'
    ],
    aiSummary: 'ONGC AEE Mechanical is a coveted Maharatna PSU position. Evaluated via GATE score + panel interview on pumps & gas turbines. Exceptional perks and 14-day rotational time off.',
    isVerified: true,
    createdAt: '2026-06-28T09:00:00.000Z',
    helpfulCount: 52
  },
  {
    id: 'exp-psu-2',
    userId: 'u-vikram',
    userName: 'Vikram S. (B.Tech EE)',
    companyName: 'NTPC',
    role: 'Executive Trainee (Electrical)',
    industryCategory: 'Government/PSU',
    candidateBackground: 'GATE Electrical engineering rank holder',
    salary: '16.0 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Group Discussion (GD) & Group Task (GT)',
        description: '10-candidate group discussion on thermal vs renewable energy transition in India followed by a prioritization task.',
        questionsAsked: [
          'Should India phase out coal-based thermal power plants completely by 2035?'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Technical & Personal Interview',
        description: 'Detailed interview on power system protection, switchgear, transformers, and grid synchronization.',
        questionsAsked: [
          'Explain Buchholz relay operation in power transformers',
          'How does a thermal power plant generator synchronize with the national grid (frequency & voltage matching)?'
        ]
      }
    ],
    prepTips: 'Group Discussion evaluates constructive listening and logical points — don\'t shout. Technical round focuses heavily on power systems.',
    difficultyRating: 4,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Township accommodation with schools, hospitals, and sports complexes',
      'Superannuation benefit scheme and post-retiree medical cover',
      'Structured 1-year Executive Training Program'
    ],
    pros: [
      'Maharatna job security, township community life, and prestige',
      'Excellent power plant electrical infrastructure exposure'
    ],
    cons: [
      'Power plant townships are located away from tier-1 metro cities'
    ],
    aiSummary: 'NTPC Executive Trainee offers Maharatna security and high power system technical exposure. GD tests constructive policy discussion; technical round tests transformer protection.',
    isVerified: true,
    createdAt: '2026-07-08T14:00:00.000Z',
    helpfulCount: 38
  },
  {
    id: 'exp-psu-3',
    userId: 'u-sameer',
    userName: 'Karthik R. (B.Tech ECE)',
    companyName: 'ISRO',
    role: 'Scientist / Engineer \'SC\' (Electronics)',
    industryCategory: 'Government/PSU',
    candidateBackground: 'ECE Graduate with passion for satellite communication',
    salary: '10.5 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: ISRO Centralized Recruitment Written Test',
        description: '80 objective questions on electromagnetic theory, satellite communications, microcontrollers, and radar engineering.',
        questionsAsked: [
          'Calculate antenna gain and parabolic reflector beamwidth at 12 GHz Ku-band',
          'DSP FIR vs IIR filter phase linearity comparison'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Senior Scientist Board Interview',
        description: '1-hour whiteboard interview solving real satellite telemetry and RF circuit design problems live.',
        questionsAsked: [
          'Draw RF low noise amplifier (LNA) circuit on whiteboard and derive noise figure',
          'How do satellite transponders prevent signal cross-talk during rain attenuation?'
        ]
      }
    ],
    prepTips: 'Focus on core electromagnetic wave propagation, RF design, and DSP. Be ready to solve equations live on a whiteboard.',
    difficultyRating: 5,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Priceless pride of contributing directly to India\'s space research missions',
      'Government quarters, CHSS comprehensive medical care',
      'Peaceful, research-oriented laboratory atmosphere'
    ],
    pros: [
      'Enormous national pride and research freedom on space satellite projects',
      'Supportive mentorship from world-class scientists'
    ],
    cons: [
      'Strict security clearance protocols and limited public sharing of work'
    ],
    aiSummary: 'ISRO Scientist SC is the dream research job for electronics engineers. Written test and whiteboard interview demand deep electromagnetic & RF circuit physics.',
    isVerified: true,
    createdAt: '2026-07-16T10:15:00.000Z',
    helpfulCount: 64
  },
  {
    id: 'exp-psu-4',
    userId: 'u-priya',
    userName: 'Deepak S. (B.Tech Civil)',
    companyName: 'DMRC (Delhi Metro)',
    role: 'Assistant Manager (Civil Operations)',
    industryCategory: 'Government/PSU',
    candidateBackground: 'Civil Engineering Graduate',
    salary: '12.0 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: DMRC Computer Based Test (CBT)',
        description: 'CBT assessing structural analysis, soil mechanics, tunneling, and general awareness.',
        questionsAsked: [
          'Tunnel Boring Machine (TBM) cutterhead torque calculations in alluvial soil',
          'Pre-stressed concrete girder tension losses'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Executive Panel Interview',
        description: 'Interview testing metro urban planning, station construction safety, and passenger crowd management.',
        questionsAsked: [
          'How do you execute night-time track maintenance without disrupting morning metro schedules?'
        ]
      }
    ],
    prepTips: 'Focus on tunneling engineering, soil mechanics, and urban transit logistics.',
    difficultyRating: 3,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Delhi Metro official accommodation or lease allowance',
      'Free Metro pass and family health insurance',
      'Disciplined urban infrastructure work environment'
    ],
    pros: [
      'Punctual, professional corporate PSU culture with high public impact',
      'Great urban location (Delhi NCR) unlike remote PSUs'
    ],
    cons: [
      'Night maintenance windows require rotational graveyard shifts'
    ],
    aiSummary: 'DMRC Assistant Manager provides urban transit civil engineering experience in Delhi NCR. CBT + Panel interview evaluates tunneling and concrete structures.',
    isVerified: false,
    createdAt: '2026-07-24T15:30:00.000Z',
    helpfulCount: 21
  },

  // -------------------------------------------------------------------
  // CATEGORY 5: Core Engineering (4 Experiences)
  // -------------------------------------------------------------------
  {
    id: 'exp-core-1',
    userId: 'u-rahul',
    userName: 'Rahul Verma (B.E. Mechanical)',
    companyName: 'Tata Steel',
    role: 'Graduate Engineer Trainee (GET)',
    industryCategory: 'Core Engineering',
    candidateBackground: 'Final year Mechanical Engineering student',
    salary: '7.5 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Cognitive & Technical Test',
        description: 'Domain test covering fluid mechanics, thermodynamics, manufacturing engineering, and mechanical design.',
        questionsAsked: [
          'Identify stress-strain curve properties for high-carbon steel vs mild steel',
          'Thermodynamic cycle calculation for diesel vs otto cycles'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Technical & Plant Operations Panel',
        description: 'Panel of 3 senior engineers examining plant safety protocols, thermal power basics, and industrial machinery maintenance.',
        questionsAsked: [
          'How would you diagnose vibration anomalies in a continuous casting plant motor?',
          'Explain safety lockout/tagout (LOTO) protocols in steel manufacturing plants.'
        ]
      }
    ],
    prepTips: 'Focus heavily on core mechanical engineering fundamentals and plant safety awareness. Know your CAD software and thermal engineering concepts thoroughly.',
    difficultyRating: 4,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Extensive subsidized township housing & medical benefits for family',
      'Hands-on industrial machinery exposure on massive manufacturing scales',
      'Excellent long-term leadership fast-track programs for GETs'
    ],
    pros: [
      'Prestige, stability, and world-class heavy engineering experience',
      'Great benefits including subsidized township living'
    ],
    cons: [
      'Plant locations are often remote industrial towns with shift rotation schedules'
    ],
    aiSummary: 'Tata Steel GET program provides top-tier industrial exposure and township benefits. Technical rounds emphasize plant safety and core thermodynamics.',
    isVerified: true,
    createdAt: '2026-07-18T09:15:00.000Z',
    helpfulCount: 29
  },
  {
    id: 'exp-core-2',
    userId: 'u-sameer',
    userName: 'Aditya N. (B.Tech EEE)',
    companyName: 'L&T (Larsen & Toubro)',
    role: 'Graduate Engineer Trainee (GET - Construction)',
    industryCategory: 'Core Engineering',
    candidateBackground: 'B.Tech Electrical & Electronics',
    salary: '6.8 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: L&T Online Technical Test',
        description: 'Online test assessing substation design, cabling, power distribution, and engineering mathematics.',
        questionsAsked: [
          'Calculate voltage drop for 3-phase 415V underground cable over 500m distance',
          'Explain transformer differential relay protection'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Site Project Manager Interview',
        description: 'Interview testing site execution willingness, safety protocols, and contractor handling.',
        questionsAsked: [
          'Are you ready to work at mega infrastructure sites (airports/high-speed rail) under hot weather conditions?',
          'How do you ensure zero electrical accidents during high-voltage commissioning?'
        ]
      }
    ],
    prepTips: 'L&T values site execution grit. Demonstrate practical knowledge of switchgear, single-line diagrams, and safety.',
    difficultyRating: 3,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Site bachelor accommodation and project transport',
      'Unmatched hands-on experience building India\'s largest mega-structures',
      'Rapid career growth to Assistant Construction Manager'
    ],
    pros: [
      'Pinnacle construction engineering brand in Asia',
      'High responsibility early in career'
    ],
    cons: [
      'Project site postings require outdoor fieldwork and long construction schedules'
    ],
    aiSummary: 'L&T GET Construction is ideal for engineers who love mega-site execution. Evaluates substation fundamentals and field grit. Excellent long-term growth.',
    isVerified: true,
    createdAt: '2026-07-21T11:30:00.000Z',
    helpfulCount: 24
  },
  {
    id: 'exp-core-3',
    userId: 'u-ananya',
    userName: 'Tanvi S. (B.Tech Automobile)',
    companyName: 'Mahindra & Mahindra',
    role: 'Vehicle Dynamics Engineer',
    industryCategory: 'Core Engineering',
    candidateBackground: 'Automobile Engineering Graduate with Formula Student experience',
    salary: '8.2 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Vehicle Simulation Test',
        description: 'Test on suspension kinematics, steering geometry (Ackermann), and braking dynamics.',
        questionsAsked: [
          'Derive roll center height calculation for double wishbone vs MacPherson strut suspension',
          'Explain regenerative braking blending in EV SUVs'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: R&D Technical Panel (MRV Chennai)',
        description: 'In-depth review of Formula Student chassis design project at Mahindra Research Valley.',
        questionsAsked: [
          'How do you reduce NVH (Noise, Vibration, Harshness) levels in electric powertrain mounts?'
        ]
      }
    ],
    prepTips: 'Formula SAE or college Baja vehicle building experience is heavily valued. Master suspension kinematics and NVH fundamentals.',
    difficultyRating: 4,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Access to world-class proving grounds and test tracks at MRV Chennai',
      'Subsidized vehicle purchase discounts for employees',
      'High-innovation EV development ecosystem'
    ],
    pros: [
      'Exciting EV automotive innovation hub at MRV Chennai',
      'Hands-on track testing of flagship SUVs'
    ],
    cons: [
      'High workload during new vehicle launch platform milestones'
    ],
    aiSummary: 'Mahindra MRV offers top automotive R&D exposure. Formula Student vehicle experience gives a major edge. Tests suspension kinematics & NVH physics.',
    isVerified: true,
    createdAt: '2026-07-31T14:10:00.000Z',
    helpfulCount: 33
  },
  {
    id: 'exp-core-4',
    userId: 'u-priya',
    userName: 'Rohit C. (B.Tech Chemical)',
    companyName: 'Reliance Industries',
    role: 'Process Engineer (Petrochemicals)',
    industryCategory: 'Core Engineering',
    candidateBackground: 'Chemical Engineering Graduate',
    salary: '9.0 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Technical CBT',
        description: 'Questions on distillation column design, heat exchangers, chemical reaction kinetics, and P&ID diagrams.',
        questionsAsked: [
          'Calculate minimum reflux ratio using Fenske-Underwood-Gilliland equation',
          'Read and interpret Piping & Instrumentation Diagram (P&ID) control loop'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Jamnagar Refinery Operations Panel',
        description: 'Panel evaluation on continuous refinery process safety and energy integration.',
        questionsAsked: [
          'How do you handle column flooding in a naphtha cracker unit?'
        ]
      }
    ],
    prepTips: 'Master P&ID diagram reading and distillation column dynamics. Focus on safety systems (PSV, flare systems).',
    difficultyRating: 4,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Jamnagar township living with world-class sports & medical amenities',
      'Exposure to world\'s largest single-location oil refinery complex',
      'Attractive performance bonuses'
    ],
    pros: [
      'Unmatched scale of chemical process engineering in Jamnagar',
      'Top tier pay and township facilities'
    ],
    cons: [
      'Continuous 24/7 refinery shift rotations'
    ],
    aiSummary: 'Reliance Chemical Process Engineer role at Jamnagar offers world-scale refinery exposure. Technical evaluation covers distillation kinetics and P&ID reading.',
    isVerified: false,
    createdAt: '2026-08-04T09:40:00.000Z',
    helpfulCount: 20
  },

  // -------------------------------------------------------------------
  // CATEGORY 6: Finance/Banking (4 Experiences)
  // -------------------------------------------------------------------
  {
    id: 'exp-fin-1',
    userId: 'u-sameer',
    userName: 'Arjun Mehta (MBA Finance)',
    companyName: 'HDFC Bank',
    role: 'Management Trainee - Credit Risk Analytics',
    industryCategory: 'Finance/Banking',
    candidateBackground: 'MBA in Finance with 1 year prior analytical experience',
    salary: '12.5 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Financial Modeling Case Study',
        description: '2-hour case study analyzing corporate balance sheets and credit risk defaults using Excel.',
        questionsAsked: [
          'Calculate Debt Service Coverage Ratio (DSCR) for a commercial borrower case',
          'Identify red flags in working capital turnover for a manufacturing client'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Senior Risk Manager Interview',
        description: 'Scenario-based interview evaluating credit underwriting logic and regulatory compliance.',
        questionsAsked: [
          'How do macroeconomic rate hikes affect retail NPA probabilities?',
          'Walk me through RBI NPA classification guidelines.'
        ]
      }
    ],
    prepTips: 'Master financial ratio analysis (DSCR, ICR, current ratio) and Excel modeling. Stay updated on recent RBI banking guidelines.',
    difficultyRating: 3,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Strong financial sector exposure and retail/corporate banking domain mastery',
      'Competitive annual performance bonuses and banking perks',
      'Preferential employee loan rates'
    ],
    pros: [
      'High market credibility and robust credit analytics learning curve',
      'Good career mobility across private sector banking'
    ],
    cons: [
      'High workload during quarter-end reporting and strict credit turn-around-times'
    ],
    aiSummary: 'HDFC Bank Management Trainee role offers strong credit risk analytical rigor and market authority. Interview tests balance sheet analysis and RBI regulatory knowledge.',
    isVerified: true,
    createdAt: '2026-07-25T11:45:00.000Z',
    helpfulCount: 27
  },
  {
    id: 'exp-fin-2',
    userId: 'u-ananya',
    userName: 'Kavita D. (CA First Attempt)',
    companyName: 'Goldman Sachs',
    role: 'Financial Analyst (Global Markets)',
    industryCategory: 'Finance/Banking',
    candidateBackground: 'Chartered Accountant (CA) with Big-4 articleship',
    salary: '22.0 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Technical Finance & Valuation Test',
        description: 'Comprehensive test on DCF valuation, M&A accounting, options greeks, and IFRS 16 lease standards.',
        questionsAsked: [
          'Walk from Enterprise Value to Equity Value',
          'If depreciation increases by $10, how does it affect all 3 financial statements assuming 20% tax rate?'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Division VP Technical Round',
        description: 'In-depth financial modeling exercise and market macro outlook presentation.',
        questionsAsked: [
          'Pitch a long/short equity trade idea based on current US Fed interest rate trajectory',
          'Explain Black-Scholes option pricing model key assumptions'
        ]
      },
      {
        id: 'r3',
        roundName: 'Round 3: Managing Director Cultural Round',
        description: 'High-bar round testing mental math under pressure, resilience, and commercial awareness.',
        questionsAsked: [
          'What is 17 squared times 4? (Mental math test)',
          'Why Goldman Sachs Global Markets over IB or Private Equity?'
        ]
      }
    ],
    prepTips: 'Practice 3-statement financial modeling connections until second nature. Be ready for rapid mental math and macro yield curve questions.',
    difficultyRating: 5,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Tier-1 global investment banking compensation & annual performance bonus',
      'Catered dinner, late night cab facilities, and wellness stipend',
      'Unmatched prestige on Wall Street / global finance resume'
    ],
    pros: [
      'Elite financial market learning and top-tier global network',
      'Outstanding financial reward structure'
    ],
    cons: [
      'Intense hours (12-14 hours/day) during deal execution & earnings season'
    ],
    aiSummary: 'Goldman Sachs Financial Analyst is an elite finance role. Demands 3-statement modeling fluency, DCF mastery, and mental math speed under pressure.',
    isVerified: true,
    createdAt: '2026-07-30T16:00:00.000Z',
    helpfulCount: 45
  },
  {
    id: 'exp-fin-3',
    userId: 'u-rahul',
    userName: 'Varun S. (M.Com / CFA Level 2)',
    companyName: 'ICICI Bank',
    role: 'Probationary Officer (PO) - Corporate Banking',
    industryCategory: 'Finance/Banking',
    candidateBackground: 'M.Com with CFA Level 2 candidate',
    salary: '7.8 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: ICICI Aptitude & Psychometric Assessment',
        description: 'Online test assessing numerical speed, verbal reasoning, personality traits, and situational judgment.',
        questionsAsked: [
          'Chart interpretation & percentage growth calculations',
          'Psychometric situational conflict resolution scenarios'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Personal Interview & Case Study',
        description: 'Discussion on working capital loans, letter of credit (LC), bank guarantees, and trade finance.',
        questionsAsked: [
          'Differentiate between Financial Guarantee and Performance Guarantee',
          'How does a Letter of Credit (LC) mitigate international trade default risk?'
        ]
      }
    ],
    prepTips: 'Understand trade finance instruments (LC, BG, Working Capital limits) and corporate banking products.',
    difficultyRating: 3,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Structured 1-year ICICI Manipal Academy training program',
      'Staff concessional housing loan rates',
      'Fast-track Assistant Manager designation upon completion'
    ],
    pros: [
      'Strong commercial banking fundamentals training',
      'Good branch/corporate network presence across India'
    ],
    cons: [
      'Quarterly target pressures on deposit mobilization & credit disbursement'
    ],
    aiSummary: 'ICICI Bank PO is a structured commercial banking pathway. Evaluates trade finance knowledge, financial guarantees, and aptitude.',
    isVerified: false,
    createdAt: '2026-08-02T10:10:00.000Z',
    helpfulCount: 16
  },
  {
    id: 'exp-fin-4',
    userId: 'u-vikram',
    userName: 'Pooja R. (B.Sc Statistics / FRM)',
    companyName: 'JPMorgan Chase & Co.',
    role: 'Risk Management Associate',
    industryCategory: 'Finance/Banking',
    candidateBackground: 'B.Sc Statistics with FRM Part 1 cleared',
    salary: '16.5 LPA',
    interviewRounds: [
      {
        id: 'r1',
        roundName: 'Round 1: Quantitative Risk Coding Assessment',
        description: 'Python & SQL test analyzing Monte Carlo simulations, Value at Risk (VaR), and stress testing.',
        questionsAsked: [
          'Write Python script to calculate 99% 1-day Historical Value at Risk (VaR) for a portfolio of 5 stocks',
          'SQL window functions for computing rolling 30-day volatility'
        ]
      },
      {
        id: 'r2',
        roundName: 'Round 2: Risk Analytics Technical Panel',
        description: 'Discussion on Basel III capital adequacy framework, counterparty credit risk, and stress testing.',
        questionsAsked: [
          'Explain difference between Parametric VaR, Historical VaR, and Monte Carlo VaR',
          'How does Expected Shortfall (CVaR) address VaR tail risk limitations?'
        ]
      }
    ],
    prepTips: 'Combine quantitative statistics (VaR, probability distributions) with practical Python data analysis skills. FRM concepts are directly applicable.',
    difficultyRating: 4,
    outcome: 'Selected',
    verdict: 'Worth Joining',
    benefits: [
      'Competitive global banking salary and incentive structure',
      'Hybrid work model (3 days office / 2 days WFH)',
      'Tuition reimbursement for CFA / FRM certifications'
    ],
    pros: [
      'Top-tier global quantitative risk management learning',
      'Supportive culture encouraging continuous certifications'
    ],
    cons: [
      'High precision required; regulatory reporting errors have zero tolerance'
    ],
    aiSummary: 'JPMorgan Chase Risk Associate role is ideal for quant & statistics graduates. Tests Python VaR simulations, SQL, and Basel III risk frameworks.',
    isVerified: true,
    createdAt: '2026-08-05T12:00:00.000Z',
    helpfulCount: 39
  }
];
