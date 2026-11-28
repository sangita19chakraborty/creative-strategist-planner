export const ROLE_INFO = {
  title: "Creative Strategist",
  description: "A creative strategist decides which ads to make next and why, then briefs the people who make them.",
  focus: "Paid social ads",
  distinction: "Brand strategists focus more on campaign ideas, and content strategists on a company's own channels.",
  employerExpectations: [
    { company: "Yepoda (Berlin)", role: "Senior K-beauty", requirements: "Briefs, storyboards, ad metrics, test plans, 4+ years" },
    { company: "Entry-level guide", requirements: "0–2 years, portfolio of briefs valued over specific degree" },
  ],
  searchTerms: [
    "junior creative strategist",
    "paid social creative strategist",
    "performance creative",
    "growth creative"
  ]
};

export const SKILLS_MAP = [
  { category: "Strategy & Research", skills: [
    { name: "Customer Awareness Stages (Schwartz)", priority: "High", learned: false },
    { name: "Jobs to be Done (Christensen)", priority: "High", learned: false },
    { name: "Insight → Angle → Hook", priority: "High", learned: false },
    { name: "Positioning (Dunford)", priority: "Medium", learned: false },
    { name: "Mental Availability (Sharp)", priority: "Medium", learned: false },
    { name: "Brand & Sales (Binet & Field)", priority: "Medium", learned: false },
  ]},
  { category: "Creative & Copy", skills: [
    { name: "PAS & AIDA Frameworks", priority: "High", learned: false },
    { name: "Hook Writing (3 per angle)", priority: "High", learned: false },
    { name: "Storyboarding", priority: "High", learned: false },
    { name: "Brief Writing", priority: "High", learned: false },
    { name: "Google ABCDs (YouTube)", priority: "Medium", learned: false },
  ]},
  { category: "Analytics & Testing", skills: [
    { name: "Ad Metrics (Hook Rate, Hold Rate, etc.)", priority: "High", learned: false },
    { name: "Experiment Design", priority: "High", learned: false },
    { name: "Test Log Management", priority: "High", learned: false },
    { name: "Google Analytics", priority: "Medium", learned: false },
    { name: "Meta Ads Manager", priority: "Medium", learned: false },
  ]},
  { category: "Psychology & Theory", skills: [
    { name: "Cialdini's Persuasion Principles", priority: "Medium", learned: false },
    { name: "Cognitive Biases (Kahneman)", priority: "Medium", learned: false },
    { name: "Made to Stick (Heath Bros)", priority: "Low", learned: false },
  ]},
  { category: "Tools & Platforms", skills: [
    { name: "Meta Ad Library", priority: "High", learned: false },
    { name: "TikTok Creative Center", priority: "High", learned: false },
    { name: "Canva/Figma for Storyboards", priority: "High", learned: false },
    { name: "CapCut for Video", priority: "Medium", learned: false },
    { name: "Google Sheets (Swipe File)", priority: "High", learned: false },
  ]}
];

export const LEARNING_THEORIES = [
  {
    id: "awareness",
    title: "Customer Awareness Stages (Eugene Schwartz)",
    description: "5 stages of what the buyer knows. Practice by writing one hook for each.",
    stages: [
      { stage: "1. Unaware", description: "Doesn't know they have a problem" },
      { stage: "2. Problem Aware", description: "Knows problem, doesn't know solutions" },
      { stage: "3. Solution Aware", description: "Knows solutions exist, doesn't know yours" },
      { stage: "4. Product Aware", description: "Knows your product, isn't convinced" },
      { stage: "5. Most Aware", description: "Knows and wants your product, needs a nudge" }
    ],
    practice: "Write 1 hook for each stage",
    resources: ["Breakthrough Advertising - Eugene Schwartz (Weeks 1-3)"]
  },
  {
    id: "jtbd",
    title: "Jobs to be Done (Clayton Christensen)",
    description: "People buy a product to make progress in their life.",
    practice: "Write 5 'jobs' from product reviews",
    keyConcept: "Focus on the progress the customer wants to make, not the product features"
  },
  {
    id: "insight-angle-hook",
    title: "Insight, Angle, Hook",
    description: "Buyer truth → Argument → Opening line",
    practice: "Turn 1 insight into 3 angles and 9 hooks",
    framework: "Insight (buyer truth) → Angle (argument) → Hook (opening line + visual)"
  },
  {
    id: "copy-frameworks",
    title: "PAS & AIDA",
    description: "Two ways to structure an ad",
    frameworks: [
      { name: "PAS", steps: ["Problem", "Agitate", "Solve"] },
      { name: "AIDA", steps: ["Attention", "Interest", "Desire", "Action"] }
    ],
    practice: "Script one product both ways"
  },
  {
    id: "experiment-design",
    title: "Experiment Design",
    description: "Change one thing and set the metric first",
    practice: "Test 2 hooks on the same video",
    keyPrinciple: "Single variable change, metric defined before launch"
  },
  {
    id: "positioning",
    title: "Positioning (April Dunford)",
    description: "Who you serve and what you stand for",
    practice: "Map 6 brands",
    resource: "Obviously Awesome (Weeks 10-12)"
  },
  {
    id: "persuasion",
    title: "Persuasion Principles (Cialdini)",
    description: "Social proof and scarcity shape choices",
    practice: "Tag 30 ads with principles used",
    principles: ["Reciprocity", "Commitment", "Social Proof", "Authority", "Liking", "Scarcity", "Unity"]
  },
  {
    id: "mental-availability",
    title: "Mental Availability (Byron Sharp)",
    description: "Easy-to-recall brands grow",
    practice: "List 1 brand's recognizable assets",
    resource: "How Brands Grow (Weeks 7-9)"
  },
  {
    id: "binet-field",
    title: "Brand & Sales (Binet & Field)",
    description: "Long-term and short-term ads differ",
    practice: "Sort 20 ads into brand vs activation",
    resource: "The Long and the Short of It (Week 8 article)"
  },
  {
    id: "biases",
    title: "Cognitive Biases (Kahneman)",
    description: "People rely on mental shortcuts",
    practice: "Explain 5 ads using biases",
    resource: "Thinking, Fast and Slow (Later reading)"
  }
];

export const AD_METRICS = [
  { name: "Hook Rate", definition: "% who watch first 3 seconds", practiceNumber: "30%+" },
  { name: "Hold Rate", definition: "% who watch 50%+ of video", practiceNumber: "20%+" },
  { name: "Save Rate", definition: "% who save the ad", practiceNumber: "1%+" },
  { name: "Share Rate", definition: "% who share the ad", practiceNumber: "0.5%+" },
  { name: "Click-Through Rate", definition: "% who click", practiceNumber: "1%+" }
];

export const COURSES = [
  {
    id: 1,
    name: "TikTok: Creative Planning",
    platform: "TikTok Academy",
    time: "Short lessons + test",
    cost: "Free",
    deliverable: "1 TikTok brief",
    url: "https://academy.tiktok.com/",
    completed: false,
    week: 1
  },
  {
    id: 2,
    name: "HubSpot: Content Marketing",
    platform: "HubSpot Academy",
    time: "8h 23min",
    cost: "Free",
    deliverable: "Content plan",
    url: "https://academy.hubspot.com/courses/content-marketing",
    completed: false,
    week: 2
  },
  {
    id: 3,
    name: "HubSpot: Social Media Marketing",
    platform: "HubSpot Academy",
    time: "~5 hours",
    cost: "Free (skip dated parts)",
    deliverable: "Customer persona and goal",
    url: "https://academy.hubspot.com/courses/social-media",
    completed: false,
    week: 3
  },
  {
    id: 4,
    name: "Meta Blueprint: Creative Strategy",
    platform: "Meta Blueprint",
    time: "Live sessions",
    cost: "Check dates/price. Exam optional & separate",
    deliverable: "Ad test plan",
    url: "https://www.facebookblueprint.com/",
    completed: false,
    week: 9
  },
  {
    id: 5,
    name: "Google Ads Training: Creative Certification",
    platform: "Google Skillshop",
    time: "Self-paced",
    cost: "Free",
    deliverable: "3 YouTube scripts",
    url: "https://skillshop.withgoogle.com/",
    completed: false,
    week: 10
  },
  {
    id: 6,
    name: "Google Analytics Academy",
    platform: "Google Analytics Academy",
    time: "4 courses + certification",
    cost: "Free",
    deliverable: "1-page funnel report",
    url: "https://analytics.google.com/analytics/academy/",
    completed: false,
    week: 8
  }
];

export const BOOKS = [
  { weeks: "1–3", title: "Breakthrough Advertising", author: "Eugene Schwartz", focus: "Awareness stages and headlines", priority: "High" },
  { weeks: "4–6", title: "Hey Whipple, Squeeze This", author: "Luke Sullivan", focus: "Ad ideas", priority: "High" },
  { weeks: "7–9", title: "How Brands Grow", author: "Byron Sharp", focus: "How brands grow", priority: "High" },
  { weeks: "10–12", title: "Obviously Awesome", author: "April Dunford", focus: "Positioning", priority: "High" },
  { weeks: "Later", title: "Ogilvy on Advertising", author: "David Ogilvy", focus: "Classic ad wisdom", priority: "Medium" },
  { weeks: "Later", title: "Influence", author: "Robert Cialdini", focus: "Persuasion principles", priority: "Medium" },
  { weeks: "Later", title: "Made to Stick", author: "Chip & Dan Heath", focus: "Memorable ideas", priority: "Medium" },
  { weeks: "Later", title: "Thinking, Fast and Slow", author: "Daniel Kahneman", focus: "Cognitive biases", priority: "Medium" }
];

export const ARTICLES = [
  { week: 1, title: "Creative strategist role, skills and career ladder", source: "Vendor blog", url: "#" },
  { week: 1, title: "What a creative strategist does", source: "Vendor blog", url: "#" },
  { week: 2, title: "Know Your Customers' Jobs to Be Done", source: "Harvard Business Review", url: "https://hbr.org/", note: "Access may be limited" },
  { week: 3, title: "Using TikTok Creative Center Top Ads", source: "TikTok", url: "https://ads.tiktok.com/creative-center" },
  { week: 4, title: "Google's ABCDs of YouTube ads", source: "Google", url: "https://www.thinkwithgoogle.com/", note: "Attention, Branding, Connection, Direction" },
  { week: 8, title: "Summary of The Long and the Short of It", source: "Binet & Field", url: "#" }
];

export const TOOLS = [
  { name: "Meta Ad Library", use: "Competitors' live ads", watchout: "A long run does not prove success", url: "https://www.facebook.com/ads/library/" },
  { name: "TikTok Creative Center", use: "Top ads and trends", watchout: "Its click-through figure is a percentile", url: "https://ads.tiktok.com/creative-center" },
  { name: "Google Sheets", use: "Swipe file (saved ads) and test log", watchout: "Note the date you saw each ad", url: "https://sheets.google.com" },
  { name: "Canva or Figma", use: "Static ads and storyboards", watchout: "Keep layouts clear", url: "https://www.figma.com" },
  { name: "CapCut", use: "Hook variations", watchout: "Check music and asset rights", url: "https://www.capcut.com" },
  { name: "AI Assistant", use: "Sorting reviews, drafting hooks", watchout: "Verify every product claim", url: "#" }
];

export const PROJECTS = [
  {
    id: 1,
    title: "Project 1: Swipe File & Cross-Industry Ad Analysis",
    phase: "Phase 1 (Week 3)",
    description: "Build a swipe file of 60+ tagged ads across 3 industries. Analyze patterns, frameworks, and cultural nuances.",
    deliverable: "Google Sheet with 60+ ads tagged + 3-page comparative analysis (Beauty, Sports, Tech)",
    template: "test_log_columns",
    completed: false,
    week: 3,
    caseStudies: [
      {
        industry: "K-Beauty → India Market Entry",
        brands: ["COSRX India", "Innisfree India", "Laneige India", "Anua India"],
        angle: "How Korean brands adapt messaging for Indian skin concerns (humidity, pollution, price sensitivity)",
        researchSources: ["Meta Ad Library (filter by India)", "TikTok Creative Center India", "Nykaa/Instagram comments", "Reddit r/IndianSkincareAddicts"]
      },
      {
        industry: "Indian Sports Performance",
        brands: ["Nike India", "Adidas India", "Puma India", "Decathlon India", "SVR (homegrown)"],
        angle: "Cricket + running + gym culture fusion; vernacular hooks (Hindi/Tamil/Telugu)",
        researchSources: ["Meta Ad Library", "YouTube Ads Leaderboard India", "Hotstar/IPL ad breaks", "Athlete Instagram"]
      },
      {
        industry: "Global Motorsports/Lifestyle",
        brands: ["Red Bull", "Monster Energy", "Alpine F1", "McLaren", "Pirelli", "Tag Heuer"],
        angle: "High-adrenaline → lifestyle transfer; engineering credibility meets streetwear",
        researchSources: ["F1/ MotoGP official sponsors", "Drive to Survive effect analysis", "Red Bull Media House case studies", "WEC/IMSA content"]
      }
    ]
  },
  {
    id: 2,
    title: "Project 2: Three Full Creative Briefs + Storyboards",
    phase: "Phase 2 (Week 6)",
    description: "Write 3 complete creative briefs with storyboards for 3 different market-entry scenarios. Get feedback from 2 practitioners.",
    deliverable: "3 briefs (using template) + 3 storyboards (Figma/Canva) + feedback log + 1-pager per brief",
    template: "brief_template",
    completed: false,
    week: 6,
    briefs: [
      {
        title: "Brief A: K-Beauty Brand Entering India (Tier 1)",
        scenario: "Korean serum brand (e.g., COSRX/Anua) launching on Nykaa + Quick Commerce (Blinkit/Zepto)",
        goal: "Drive first-purchase at ₹1,200-1,800 price point; target 3% CTR, ₹150 CAC",
        audience: "Urban women 22-30, skincare-aware (Solution Aware), Instagram/TikTok native, price-conscious but quality-seeking",
        insight: "\"Korean = clinical efficacy\" but \"Indian skin = unique needs (humidity, pollution, melanin)\"",
        angles: [
          "Angle 1: Science meets local reality — 'Clinically proven in Seoul, tested in Mumbai humidity'",
          "Angle 2: Routine minimalism — 'Your 10-step routine distilled to 3 steps that survive Delhi AQI'",
          "Angle 3: Ingredient transparency — 'Centella % they hide, we highlight. Compare labels.'"
        ],
        hooks: [
          "Hook 1 (Visual): Split screen — Seoul lab vs. Mumbai street. Text: 'Same formula. Different reality.'",
          "Hook 2 (Visual): Drop test — serum on skin, zoom to absorption. Text: 'Absorbs before your AC kicks in.'",
          "Hook 3 (Visual): Price reveal — Nykaa MRP ₹2,499 → Launch ₹1,499. Text: 'Direct from Seoul. No middleman markup.'"
        ],
        deliverables: ["Brief doc", "6-frame storyboard per angle (18 frames)", "CapCut rough cuts for 2 hooks"]
      },
      {
        title: "Brief B: Indian Sports Brand — Running Community Launch",
        scenario: "Homegrown brand (e.g., SVR/Alcis) launching carbon-plate marathon shoe ₹12,999 vs Nike ₹24,999",
        goal: "Pre-sell 500 pairs in 30 days; build waitlist 2,000+; position as 'Indian-engineered for Indian runners'",
        audience: "Marathon trainers 25-40, Strava-active, value-conscious, nationalist pride + performance",
        insight: "\"Imported shoes = overpriced, not tested on Indian roads/heat. We run here, we build here.\"",
        angles: [
          "Angle 1: Road-tested — 'Delhi potholes to Mumbai humidity. 5,000km on Indian roads before launch.'",
          "Angle 2: Community-first — 'Designed with 50 Indian pacers. Not a lab. A WhatsApp group.'",
          "Angle 3: Value disruption — 'Carbon plate + PEBA foam at 50% the price. No athlete tax.'"
        ],
        hooks: [
          "Hook 1: Pothole montage → shoe intact. Text: 'Survived Delhi. Will survive your marathon.'",
          "Hook 2: WhatsApp screenshot — pacer feedback. Text: '50 runners. 0 complaints. 1 shoe.'",
          "Hook 3: Side-by-side lab test — foam compression. Text: 'Same PEBA. Half the price.'"
        ],
        deliverables: ["Brief doc", "6-frame storyboard per angle", "UGC brief for 10 micro-influencers"]
      },
      {
        title: "Brief C: Global Motorsports → Lifestyle Crossover",
        scenario: "F1 team merchandise (e.g., Alpine/McLaren) or energy drink (Red Bull) targeting Indian Gen-Z",
        goal: "Build brand affinity beyond race weekends; drive merch sales + app installs during off-season",
        audience: "Tech/engineering students 18-25, gaming (F1 23/Assetto Corsa), Instagram Reels/TikTok, aspirational",
        insight: "\"F1 = peak engineering porn. Indian youth love specs, data, speed. But they watch, don't wear.\"",
        angles: [
          "Angle 1: Engineering flex — '1,000hp. 1.8s pit stop. 0.001mm tolerance. Wear the spec sheet.'",
          "Angle 2: Data obsession — 'Telemetry > opinion. Your fitbit tracks heart rate. F1 tracks 300 sensors/lap.'",
          "Angle 3: Off-track identity — 'Race Sunday. Hoodie Monday. The paddock doesn't clock out.'"
        ],
        hooks: [
          "Hook 1: CFD simulation visual — airflow over wing. Text: 'This air pays my rent.'",
          "Hook 2: Pit stop POV — 1.8s tire change. Text: 'Your morning routine takes 20min. Theirs: 1.8s.'",
          "Hook 3: Driver radio — 'Box, box.' Cut to: unboxing merch. Text: 'Only command that matters.'"
        ],
        deliverables: ["Brief doc", "6-frame storyboard per angle", "Static ad pack (3 formats)"]
      }
    ]
  },
  {
    id: 3,
    title: "Project 3: Test Execution — Launch Mini-Campaigns",
    phase: "Phase 3 (Week 9)",
    description: "Produce and test 6-9 video variations across the 3 briefs. Log every test. Write up learnings.",
    deliverable: "6-9 videos posted (Reels/TikTok/Shorts) + test log (Google Sheets) + 2-page results deck",
    template: "test_log_columns",
    completed: false,
    week: 9,
    testPlan: {
      structure: "2 hooks × 3 angles × 1 brief = 6 tests minimum per brief. Start with 1 brief (K-Beauty India) for speed.",
      production: [
        "Use CapCut/InShot — keep production <2hrs per video",
        "UGC style: phone footage, native captions, trending audio",
        "First 3 seconds = hook. Next 7s = proof. Last 3s = CTA.",
        "Formats: 9:16 (Reels/TikTok), 1:1 (Feed), 16:9 (YouTube Shorts)"
      ],
      logging: "Use TEST_LOG_COLUMNS template. Track: hook_rate (3s), hold_rate (50%), saves, shares, clicks, CAC if paid boost",
      budget: "₹0 organic first. If hook_rate >30%, boost ₹500/test for 3 days. Measure CAC, not views.",
      analysis: "Week 9 deliverable: Which angle won? Which hook? Why? What changes for Week 10?"
    }
  },
  {
    id: 4,
    title: "Project 4: Portfolio Case Study Deep-Dive (2 Case Studies)",
    phase: "Phase 4 (Week 11)",
    description: "Polish your 2 strongest briefs into portfolio-ready case studies. Build live portfolio page (Notion/Framer/Carrd).",
    deliverable: "2 full case studies (5-page each) + live portfolio URL + bilingual hooks (EN/HI for India projects)",
    template: "brief_template",
    completed: false,
    week: 11,
    caseStudyStructure: [
      "1. Context & Goal (1 slide): Brand, market, objective, metric, budget",
      "2. Audience & Awareness Stage (1 slide): Persona, JTBD, Schwartz stage, proof",
      "3. Insight & Angle (1 slide): Core tension, 3 angles, why these 3",
      "4. Hooks & Scripts (2 slides): 3 hooks with first-frame visuals, full script + storyboard",
      "5. Test Plan & Results (2 slides): Variable tested, metrics, learnings, next iteration",
      "6. Reflection (1 slide): What you'd do differently, what surprised you"
    ],
    portfolioSites: [
      { name: "Framer", url: "https://framer.com", note: "Free tier, beautiful templates, custom domain" },
      { name: "Notion + Super.so", url: "https://super.so", note: "Write in Notion, publish as site, $16/mo" },
      { name: "Carrd", url: "https://carrd.co", note: "Free, one-page, custom domain $19/yr" },
      { name: "Wix/WordPress", url: "https://wix.com", note: "More control, steeper learning curve" }
    ]
  }
];

export const BRIEF_TEMPLATE = [
  { field: "Goal", prompt: "What should change, and how will you measure it?" },
  { field: "Audience", prompt: "Who is it, and what do they already know?" },
  { field: "Insight", prompt: "What tension or desire are you using?" },
  { field: "Message", prompt: "What is the one argument?" },
  { field: "Proof", prompt: "What supports the claim?" },
  { field: "Hooks", prompt: "3 opening lines with first-frame visuals" },
  { field: "Script", prompt: "Shots, length, shape and on-screen text" },
  { field: "Action", prompt: "What should the viewer do next?" },
  { field: "Rules", prompt: "What must be included or avoided?" },
  { field: "Test", prompt: "What changes, for how long, and when to stop or scale?" }
];

export const TEST_LOG_COLUMNS = "test_id,date,platform,angle,hook,variable_changed,views,hook_rate,hold_rate,saves,shares,clicks,learning,next_action";

export const WEEKLY_PLAN = [
  {
    phase: "Phase 1: Foundations (30 Nov – 20 Dec)",
    weeks: [
      {
        week: 1,
        date: "30 Nov",
        tasks: [
          "Read the two role articles",
          "Save 10 job posts",
          "Start the swipe file (Google Sheets)",
          "Take TikTok Creative Planning course",
          "Save and tag first 20 ads"
        ],
        focus: "Role understanding + swipe file setup"
      },
      {
        week: 2,
        date: "7 Dec",
        tasks: [
          "Study awareness stages (Schwartz)",
          "Learn Jobs to be Done (Christensen)",
          "Memorize metrics table",
          "HubSpot Content Marketing (first half)",
          "Tag 30 ads in swipe file"
        ],
        focus: "Core theory + ad metrics"
      },
      {
        week: 3,
        date: "14 Dec",
        tasks: [
          "Finish HubSpot Content Marketing",
          "Tag 60 ads total",
          "Publish Project 1 (swipe file analysis)"
        ],
        focus: "First portfolio piece"
      }
    ]
  },
  {
    phase: "Phase 2: Briefs & Copy (21 Dec – 10 Jan)",
    weeks: [
      {
        week: 4,
        date: "21 Dec",
        tasks: [
          "Learn copy structures (PAS, AIDA)",
          "Study Google ABCDs",
          "Write 30 hooks",
          "Start HubSpot Social Media Marketing"
        ],
        focus: "Copy frameworks + hook writing"
      },
      {
        week: 5,
        date: "28 Dec",
        tasks: [
          "Write 3 creative briefs",
          "Get feedback from 2 people",
          "Continue HubSpot Social Media"
        ],
        focus: "Brief writing + feedback"
      },
      {
        week: 6,
        date: "4 Jan",
        tasks: [
          "Revise briefs based on feedback",
          "Draw storyboards for 3 briefs",
          "Publish Project 2 (3 briefs + storyboards)"
        ],
        focus: "Storyboards + second portfolio piece"
      }
    ]
  },
  {
    phase: "Phase 3: Test & Apply (11 Jan – 31 Jan)",
    weeks: [
      {
        week: 7,
        date: "11 Jan",
        tasks: [
          "Learn experiment design",
          "Shoot 6 video variations",
          "Send first 5 job applications"
        ],
        focus: "Production + start applying"
      },
      {
        week: 8,
        date: "18 Jan",
        tasks: [
          "Post and log tests",
          "Google Analytics courses",
          "Send 5 applications"
        ],
        focus: "Testing + analytics"
      },
      {
        week: 9,
        date: "25 Jan",
        tasks: [
          "Write up Project 3 results",
          "Attend Meta Blueprint session (if available)",
          "Send 5 applications"
        ],
        focus: "Results + third portfolio piece"
      }
    ]
  },
  {
    phase: "Phase 4: Specialize & Interview (1 Feb – 21 Feb)",
    weeks: [
      {
        week: 10,
        date: "1 Feb",
        tasks: [
          "Project 4 research & personas",
          "Google Ads Creative training",
          "Send 5 applications"
        ],
        focus: "Specialization + applications"
      },
      {
        week: 11,
        date: "8 Feb",
        tasks: [
          "Finish Project 4",
          "Build portfolio page",
          "Send 5 applications"
        ],
        focus: "Portfolio + applications"
      },
      {
        week: 12,
        date: "15 Feb",
        tasks: [
          "2 mock interviews",
          "1 timed brief test",
          "Review replies and adjust"
        ],
        focus: "Interview prep + iteration"
      }
    ]
  }
];

export const APPLY_GUIDE = {
  portfolio: {
    headline: "Creative strategist | short-form video | K-beauty & sports | India/Global | multilingual",
    caseStudyOrder: [
      "Goal & metric",
      "Audience & awareness stage",
      "Insight & angle",
      "Hooks (3) with first-frame visuals",
      "Script & storyboard",
      "Test plan & results",
      "Learning & next steps"
    ]
  },
  applicationChecklist: [
    { item: 'Headline: "Creative strategist | short-form video | K-beauty & sports | India/Global | multilingual"', done: false },
    { item: "Portfolio link at top of résumé and LinkedIn", done: false },
    { item: "Résumé bullets: action, work, result with provable numbers", done: false },
    { item: "Short teardown for each priority company: 3 observations + 2 ad ideas", done: false },
    { item: "Search in English, Hindi, Korean on LinkedIn, Wanted, KOWORK, Naukri, Wellfound", done: false },
    { item: "Check visa requirements for Korea/Global roles; India roles - notice period", done: false },
    { item: "Track: company, role, date sent, follow-up, reply", done: false }
  ],
  outreachMessage: "Hi [name], I make short-form video about [Seoul/Indian sports/beauty] and have worked with [K-beauty/sports] brands as a creator/strategist. I studied [brand]'s recent ads and drafted two test ideas: [link]. May I ask what your team looks for in a junior creative strategist?",
  jobBoards: [
    { name: "LinkedIn Jobs", url: "https://linkedin.com/jobs", regions: ["Global", "India", "Korea", "SE Asia"] },
    { name: "Wellfound (AngelList)", url: "https://wellfound.com", regions: ["Global", "Startups"], note: "Best for early-stage creative roles" },
    { name: "Naukri.com", url: "https://www.naukri.com", regions: ["India"], note: "India's largest job board" },
    { name: "Cutshort", url: "https://cutshort.io", regions: ["India"], note: "Tech/startup focused, referral-based" },
    { name: "Instahyre", url: "https://instahyre.com", regions: ["India"], note: "Curated startup roles" },
    { name: "Wanted", url: "https://www.wanted.co.kr", regions: ["Korea"], note: "Korea tech/creative roles" },
    { name: "KOWORK", url: "https://kowork.ai", regions: ["Korea"], note: "K-beauty/fashion listings" },
    { name: "Glassdoor", url: "https://glassdoor.com", regions: ["Global"], note: "Company reviews + salary data" },
    { name: "Creativepool", url: "https://creativepool.com", regions: ["UK", "Europe", "Global"], note: "Creative industry specific" },
    { name: "The Dots", url: "https://the-dots.com", regions: ["UK", "Europe", "Global"], note: "Creative network + jobs" },
    { name: "Behance Jobs", url: "https://behance.net/jobs", regions: ["Global"], note: "Portfolio-first creative roles" }
  ],
  interviewQuestions: [
    { question: "Walk us through an ad you like", include: "Audience, awareness stage, hook, angle, proof, test idea" },
    { question: "A video has a low hook rate. What now?", include: "Change the opening, keep the rest, set the metric" },
    { question: "Many clicks but few sales?", include: "Check offer, landing page, price and message match" },
    { question: "How do you brief a creator?", include: "One message, required proof, freedom of delivery, examples" },
    { question: "How do you use AI?", include: "Faster research and drafts, checked by you" },
    { question: "Why you?", include: "Content practice, market entry work, languages, with examples" },
    { question: "Take-home task approach", include: "State assumptions, give 3 different angles, end with a test plan" },
    { question: "How would you adapt a Korean beauty ad for India?", include: "Climate/humidity framing, price sensitivity, ingredient education, local creator UGC" },
    { question: "How do you approach a sports performance brand?", include: "Athlete credibility, data/specs, community proof, vernacular hooks" }
  ]
};

export const JOB_SEARCH_KEYWORDS = [
  // Core roles
  "junior creative strategist",
  "paid social creative strategist",
  "performance creative",
  "growth creative",
  "creative strategist paid social",
  "social creative strategist",
  "TikTok creative strategist",
  "Meta creative strategist",
  "performance marketing creative",
  "creative analyst",
  // India-specific
  "creative strategist India",
  "paid social strategist India",
  "performance marketing creative India",
  "growth creative India",
  "social media creative strategist India",
  "brand creative strategist India",
  // Sports/Performance
  "sports creative strategist",
  "performance sports marketing",
  "athletic brand creative strategist",
  "fitness creative strategist",
  "motorsports marketing creative",
  // Global/Remote
  "remote creative strategist",
  "creative strategist remote",
  "paid social remote",
  "performance creative remote"
];

export const K_BEAUTY_BRANDS = [
  "Yepoda", "COSRX", "Innisfree", "Laneige", "Etude House", "Missha",
  "Sulwhasoo", "Amorepacific", "Dr. Jart+", "Klairs", "Purito", "Benton",
  "Some By Mi", "Beauty of Joseon", "Round Lab", "Anua", "Numbuzin"
];

export const INDIA_BEAUTY_BRANDS = [
  "Nykaa", "Mamaearth", "Plum", "WOW Skin Science", "Minimalist", "The Derma Co",
  "Dot & Key", "Pilgrim", "Foxtale", "Deconstruct", "Suganda", "Aminu",
  "Kama Ayurveda", "Forest Essentials", "Just Herbs", "Vilvah", "Juicy Chemistry"
];

export const INDIA_SPORTS_BRANDS = [
  "SVR (Seven Volts Running)", "Alcis Sports", "Nivia", "Cosco", "Vector X",
  "Nike India", "Adidas India", "Puma India", "Under Armour India",
  "Decathlon India", "Fitpage", "Runna", "Strava", "GOQii", "HealthifyMe"
];

export const GLOBAL_MOTORSPORTS_BRANDS = [
  "Red Bull Racing", "Red Bull Media House", "Monster Energy", "Alpine F1 Team",
  "McLaren Racing", "McLaren Applied", "Ferrari", "Mercedes-AMG Petronas",
  "Pirelli", "Brembo", "Tag Heuer", "Richard Mille", "Bell Helmets",
  "Alpinestars", "Dainese", "Sparco", "OMP Racing", "Stand 21"
];

export const GLOBAL_SAAS_CREATIVE_BRANDS = [
  "Vercel", "Linear", "PostHog", "Supabase", "Railway", "Render",
  "Notion", "Figma", "Framer", "Webflow", "Patreon", "Kajabi",
  "ConvertKit", "Beehiiv", "Substack", "Ghost", "Loom", "Arc Browser"
];