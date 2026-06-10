// Single source of truth for all site content.
// Edit this file to update the site — no markup changes needed.
window.PORTFOLIO_DATA = {
  profile: {
    name: "Chandra Sekhar Gidijala",
    title: "Data Science Leader",
    tagline:
      "Senior Data Scientist turning consumer purchase signals and marketing data into strategic decisions. 10+ years across fintech, asset management, and consumer intelligence."
  },

  meta: {
    logo: "CSG",
    location: "Chicago, IL",
    status: "Open to new opportunities",
    email: "csgidijala@gmail.com",
    linkedin: "https://www.linkedin.com/in/csgidijala/"
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Expertise", href: "#expertise" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" }
  ],

  hero: {
    role: "Senior Data Scientist II · Affinity Solutions",
    stats: [
      { value: "10+", label: "Years Experience" },
      { value: "$40B+", label: "Fund Flow Models" },
      { value: "200K+", label: "Clients Modeled" },
      { value: "IIT", label: "Kanpur Alumni" }
    ],
    actions: [
      { label: "Get in touch", href: "#contact", primary: true },
      { label: "View experience", href: "#experience", primary: false }
    ]
  },

  about: {
    tag: "About",
    title: "Passionate data thinker",
    paragraphs: [
      "I'm a data science leader passionate about <strong>transforming complex data into actionable strategies</strong> that drive business growth and innovation. With a strong foundation in marketing analytics and financial services, I specialize in building advanced analytical frameworks that optimize decision-making and deliver measurable impact.",
      "Currently at <strong>Affinity Solutions</strong> as Senior Data Scientist II, leveraging the most deterministic signal in marketing: real consumer purchase data. Previously at <strong>Discover Financial Services</strong> for 5 years as Principal Data Scientist — leading initiatives across media mix modeling, multi-touch attribution, and deposits pricing analytics. Before that, 5 years at <strong>EXL</strong> building data products for a top-10 global asset manager.",
      "Dual-degree <strong>IIT Kanpur alumnus</strong> (MS + BS, Computer Science) who thrives at the intersection of rigorous quantitative thinking and clear business storytelling."
    ]
  },

  experience: {
    tag: "Career",
    title: "Professional journey",
    items: [
      {
        period: "Jan 2026 — Present",
        company: "Affinity Solutions",
        companyUrl: "https://www.affinity.solutions",
        role: "Senior Data Scientist II",
        location: "Remote · Chicago",
        description:
          "Working at the forefront of consumer purchase intelligence — leveraging deterministic purchase signals from millions of credit and debit cards to power experimentation, causal measurement, and AI-driven insights. Driving measurable client impact through advanced analytics and cross-functional collaboration with leadership and product teams.",
        tags: [
          "Consumer Purchase Intelligence",
          "Causal Measurement",
          "Experimentation",
          "AI-Driven Insights"
        ]
      },
      {
        period: "2020 — 2025",
        company: "Discover Financial Services",
        companyUrl: null,
        role: "Principal Data Scientist",
        location: "Chicago, IL",
        description:
          "Led cross-functional data science initiatives across pricing, acquisition marketing, media attribution, and customer lifecycle. Built Bayesian Hierarchical Media Mix Models (MMM) to optimize media spend and identify top-performing channels by ROAS. Developed Multi-Touch Attribution (MTA) methodology stitching online and offline touchpoints across the full customer journey. Designed an automated competitor price tracking tool in Python, cutting 40 hours/month of manual effort and enabling real-time pricing agility. Delivered monthly strategic pricing recommendations to the executive Pricing Committee.",
        tags: [
          "Media Mix Modeling",
          "Multi-Touch Attribution",
          "Bayesian Modeling",
          "Deposits Pricing",
          "Python · ML · Time Series"
        ]
      },
      {
        period: "2015 — 2020",
        company: "EXL",
        companyUrl: null,
        role: "Senior Manager, Data Science",
        location: "New York, NY",
        description:
          "Led data strategy and analytics for one of the world's top 10 asset managers by AUM. Directed buildout of scalable data products — growing the engagement from a pilot to a 5× team scale-up. Developed a $40B fund flow recapture system and a $1.87B revenue attribution pipeline. Designed a recommender engine for 200K+ institutional clients using collaborative filtering. Built entity resolution tools unifying 100+ client-level metrics into a centralized CRM dashboard. Also consulted on marketing analytics and sales strategy for the largest broadcasting and cable company (Fortune 50) in the world.",
        tags: [
          "Recommender Systems",
          "Fund Flow Analytics",
          "Entity Resolution",
          "Spark · Python · SQL · SAS",
          "Asset Management"
        ]
      },
      {
        period: "May — Jul 2013",
        company: "Dolat Capital",
        companyUrl: null,
        role: "Quantitative Analyst Intern",
        location: "Mumbai, India",
        description:
          "Built statistical financial models using time series forecasting in C/C++. Developed a C-Support Vector Machine (SVM) using Sequential Minimal Optimization (SMO). Implemented Auto-Regressive Moving Average (ARMA) models for real-time financial data analysis using Yule-Walker and Burg procedures with Final Prediction Error (FPE) optimization.",
        tags: ["Time Series Forecasting", "SVM", "ARMA Models", "C / C++"]
      }
    ]
  },

  expertise: {
    tag: "What I do",
    title: "Areas of expertise",
    items: [
      {
        title: "Media Mix Modeling",
        description:
          "Building Bayesian Hierarchical MMM models to quantify media spend impact on revenue. Generating optimized budget allocation scenarios and identifying top-performing channels by return on ad-spend."
      },
      {
        title: "Multi-Touch Attribution",
        description:
          "Developing methodology to stitch online and offline touchpoints across the full customer journey — distributing credit across channels to reveal the true cost per customer acquisition."
      },
      {
        title: "Consumer Purchase Intelligence",
        description:
          "Transforming real-time card transaction data into behavioral insights — identifying spending patterns, brand loyalty signals, and competitive dynamics to drive strategic decisions."
      },
      {
        title: "Recommender Systems",
        description:
          "Designed collaborative filtering engines for 200K+ institutional clients, boosting campaign personalization at scale. Built behavioral purchase signal models that drive targeted engagement and revenue growth."
      },
      {
        title: "Pricing & Competitive Analytics",
        description:
          "Automated competitor price tracking with Python, reducing 40 hrs/month of manual effort. Delivered data-driven pricing recommendations to executive committees using macroeconomic indicators and product mix analysis."
      },
      {
        title: "Executive Storytelling",
        description:
          "Translating complex model outputs into compelling narratives for executive and cross-functional audiences. Bridging data science and business strategy to drive confident, informed decision-making at the leadership level."
      }
    ]
  },

  skills: {
    tag: "Technical stack",
    title: "Tools & technologies",
    groups: [
      {
        category: "Languages",
        items: ["Python", "SQL", "R", "SAS", "C / C++", "Scala / PySpark"]
      },
      {
        category: "ML & Modeling",
        items: [
          "Bayesian Hierarchical Models",
          "Media Mix Modeling",
          "Recommender Systems",
          "Time Series Forecasting",
          "XGBoost / LightGBM",
          "Scikit-learn"
        ]
      },
      {
        category: "Data & Platforms",
        items: [
          "Apache Spark / SparkML",
          "Snowflake",
          "Hadoop / Hive",
          "AWS",
          "Pandas / NumPy",
          "dbt"
        ]
      },
      {
        category: "Domain Expertise",
        items: [
          "Marketing Analytics",
          "Multi-Touch Attribution",
          "Pricing Strategy",
          "Asset Management Analytics",
          "Consumer Purchase Intelligence",
          "Marketing Strategy"
        ]
      }
    ]
  },

  education: {
    tag: "Academic foundation",
    title: "Education",
    items: [
      {
        degree: "Master's Degree — Computer Science & Engineering",
        school: "Indian Institute of Technology, Kanpur",
        badge: "MS",
        description:
          "Specialized in Cloud Computing, Software Engineering, and Mobile Computing at one of India's premier technical institutions. The rigorous curriculum sharpened the systems-level thinking and engineering discipline that underpins a decade of applied data science work."
      },
      {
        degree: "Bachelor's Degree — Computer Science & Engineering",
        school: "Indian Institute of Technology, Kanpur",
        badge: "BS",
        description:
          "Active in the Entrepreneurship Cell, Photography Club, and Alumni Contact Program. Member of the Rubik's Cube Hobby Group. The IIT undergraduate experience fostered the analytical rigor and collaborative spirit that define Chandra's approach to every problem."
      }
    ]
  },

  contact: {
    tag: "Let's connect",
    title: "Open to opportunities & collaboration",
    description:
      "Whether it's a challenging analytics problem, an exciting new role, or just a conversation about data science — I'd love to hear from you.",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/csgidijala/", primary: true },
      { label: "Email me", href: "mailto:csgidijala@gmail.com", primary: false }
    ]
  },

  footer: {
    left: "© 2026 Chandra Sekhar Gidijala · Chicago, IL",
    right: "Data Science Leader"
  }
};
