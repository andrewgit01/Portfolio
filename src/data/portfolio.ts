// ============================================================
//  YOUR PORTFOLIO CONTENT — edit this file to update the site.
//  Text goes between quotes "like this". Keep the commas.
//  Anything in [SQUARE BRACKETS] is a placeholder to replace.
// ============================================================

export const site = {
  name: "Andrew Haddad",
  headline:
    "Industrial Engineering student at AUB working on simulation, analytics and strategy.",
  // Shown in Google results and link previews (WhatsApp, LinkedIn…)
  description:
    "Andrew Haddad, Industrial Engineering and Management student at the American University of Beirut. Projects in simulation, machine learning and operations strategy.",
  location: "Beirut, Lebanon",
  email: "ath10@mail.aub.edu",
  linkedin: "https://www.linkedin.com/in/andrewhaddad01",
  contactTitle: "Let's talk.",
  contactText:
    "I'm open to graduate roles in operations, supply chain, analytics and consulting from mid-2027. The quickest way to reach me is email.",
};

// The large paragraph under the photo on the home page
export const statement =
  "I've modelled how a hospital could cut its elevator waits by more than half, built pricing models that placed 3rd in a live competition, and co-founded a carpooling startup. I'm currently working on my final year project with Wakilni.";

export const about = {
  paragraphs: [
    "I'm a final-year Industrial Engineering and Management student at the American University of Beirut, graduating in June 2027.",
    "Most of my work sits where operations meet data: I build simulations, train predictive models and work out which change is worth making. I'm currently working on my final year project with Wakilni.",
  ],
};

// ------------------------------------------------------------
//  Shared building blocks for detail pages
// ------------------------------------------------------------
export type Figure =
  | {
      kind: "bars";
      title: string;
      caption?: string;
      bars: { label: string; value: number; display: string; highlight?: boolean }[];
    }
  | { kind: "table"; title: string; caption?: string; head: string[]; rows: string[][] };

export type Section = { title: string; paras: string[]; figures?: Figure[] };

// ------------------------------------------------------------
//  PROJECTS — the order here is the order on the site.
//  stat / statLabel: the big number on the home page (optional).
//  overview: the paragraph shown on the Projects page.
// ------------------------------------------------------------
export type Project = {
  slug: string; // the web address: /projects/<slug>
  title: string;
  summary: string; // one line under the title
  overview: string;
  status?: string; // e.g. "In progress"
  stat?: string;
  statLabel?: string;
  meta: { label: string; value: string }[];
  sections: Section[];
  tools: string[];
  image?: { src: string; alt: string }; // put images in /public/images
};

export const projects: Project[] = [
  {
    slug: "hospital-elevators",
    title: "Hospital elevator simulation",
    summary: "A simulation of AUB Medical Center's elevators. The best scenario cut the average wait by 53%.",
    overview:
      "We timed passengers on site, fitted the data to distributions and built a discrete-event model of two elevators serving seven floors in Arena. The model reproduced our observations with 95.2% accuracy, then let us compare a third elevator, a floor split and faster door cycles on waiting time, queue length, utilisation and cost.",
    stat: "53%",
    statLabel: "shorter average wait in the best scenario",
    meta: [
      { label: "Context", value: "Simulation course project, [ADD COURSE CODE]" },
      { label: "When", value: "September – December 2025" },
      { label: "Team", value: "4 students" },
      { label: "My role", value: "[ADD YOUR ROLE]" },
    ],
    sections: [
      {
        title: "The problem",
        paras: [
          "Two elevators serve seven floors of the building we studied at AUB Medical Center, and queues build up at busy times. Our goal was to find changes that cut the wait, and to show what each one would cost.",
        ],
      },
      {
        title: "Data",
        paras: [
          "We collected our own data on site: for each person, how long they waited for an elevator and how long it took them to reach their floor.",
          "We then fitted these observations to probability distributions, which became the inputs of the model: when people arrive, where they are going, and how long each part of the trip takes.",
        ],
      },
      {
        title: "The model",
        paras: [
          "We built a discrete-event simulation in Arena, with Python for the analysis. The model includes both elevators, all seven floors, each passenger's destination, and the split between people who take the elevator and people who take the stairs.",
          "To validate it, we compared the model's output with the data we had collected. It matched with 95.2% accuracy, so we could use it to test changes before anyone spent money on them.",
          "We tracked five measures: average waiting time, ride time, total time in the system, queue length, and how busy each elevator was.",
        ],
      },
      {
        title: "Scenarios",
        paras: [
          "Add a third elevator. Split the floors: elevator A serves floors 2 to 5 and elevator B serves floors 6 and 7. Speed up transfers and shorten the time the doors take to open and close.",
        ],
        figures: [
          {
            kind: "table",
            title: "Simulation results by scenario",
            caption: "Averages from our Arena model. Times in seconds.",
            head: ["", "Current", "Third elevator", "Split floors", "Faster transfer and doors"],
            rows: [
              ["Waiting time", "67.8", "31.5", "60.0", "36.3"],
              ["Ride time", "61.9", "58.4", "51.7", "47.4"],
              ["Total time", "129.8", "89.9", "111.6", "83.4"],
              ["Queue length", "10.2", "4.9", "9.2", "5.6"],
              ["Elevator utilisation", "80%, 80%", "77% each", "81%, 76%", "83%, 83%"],
            ],
          },
        ],
      },
      {
        title: "The result",
        paras: [
          "A third elevator cut the average wait by 53% and halved the queue, but it is the most expensive option by far.",
          "Faster transfers and door cycles cut the wait by 46% and gave the lowest total time of any scenario, for a fraction of the cost and with no extra running costs. We recommended it as the best return on investment.",
          "Splitting the floors helped least: the wait fell by 11%, and the load became uneven between the two elevators.",
        ],
        figures: [
          {
            kind: "bars",
            title: "Reduction in average waiting time",
            caption: "Compared with the current two-elevator system.",
            bars: [
              { label: "Third elevator", value: 53, display: "53%" },
              { label: "Faster transfer and doors", value: 46, display: "46%", highlight: true },
              { label: "Split floors", value: 11, display: "11%" },
            ],
          },
          {
            kind: "table",
            title: "Cost of the two strongest options",
            caption: "Our estimates for the recommendation.",
            head: ["", "Third elevator", "Faster transfer and doors"],
            rows: [
              ["Upfront cost", "$80,000 – $150,000", "$5,000 – $20,000"],
              ["Running cost", "+$1,200 – $6,000 a year", "No change"],
              ["Overall", "Largest impact, highest cost", "Best return, fast payoff"],
            ],
          },
        ],
      },
    ],
    tools: ["Arena", "Python", "Discrete-event simulation", "Distribution fitting", "Time studies"],
  },
  {
    slug: "quoting-game",
    title: "Fraud detection and pricing",
    summary: "Machine learning models for fraud and pricing that finished 3rd in a live quoting competition.",
    overview:
      "A two-stage decision system for a simulated generator broker: a LightGBM classifier decides whether a quote request is fraudulent, and a LightGBM quantile regression sets the price. We added a confidence filter based on the spread between quantile predictions, then tuned the policy round by round against competing teams, climbing from the bottom half to 3rd.",
    stat: "3rd",
    statLabel: "final place, up from the bottom half",
    meta: [
      { label: "Context", value: "INDE 535, Data Analytics for OR and Financial Engineering" },
      { label: "When", value: "Spring 2026" },
      { label: "Team", value: "4 students" },
      { label: "My role", value: "[ADD YOUR ROLE]" },
    ],
    sections: [
      {
        title: "The problem",
        paras: [
          "Our team played a broker for used power generators. For every request for a quote, we had to decide whether it was genuine, and if so, what price to quote.",
          "We competed live against [ADD NUMBER OF TEAMS] other teams on the same requests. The highest quote at or below the customer's willingness to pay won a commission of 0.8% of the price. A losing bid, or any bid on a fraudulent request, cost a 0.2% penalty. Not quoting cost nothing.",
        ],
      },
      {
        title: "Fraud model",
        paras: [
          "We treated fraud as binary classification. Only about 8% of requests were fraudulent, so accuracy alone was misleading; we judged models on precision, recall, F1 and ROC-AUC.",
          "The raw features carried little fraud signal, so we engineered new ones: fraud rate by service zone and request channel, fraud rate by brand and channel, and a z-score of generator age. The first two became the most important features in the final model.",
          "LightGBM came out ahead of random forest and logistic regression overall. KNN and SVM were too slow on a dataset this size. The signal stayed weak for every model, which shaped our strategy later.",
        ],
        figures: [
          {
            kind: "table",
            title: "Fraud models on the validation set",
            head: ["Model", "Accuracy", "F1", "ROC-AUC"],
            rows: [
              ["LightGBM", "0.616", "0.167", "0.587"],
              ["Random forest", "0.590", "0.170", "0.589"],
              ["Logistic regression", "0.534", "0.167", "0.587"],
            ],
          },
        ],
      },
      {
        title: "Pricing model",
        paras: [
          "Overpricing loses the deal, while underpricing only costs some margin. So instead of predicting the average price, we used LightGBM with quantile loss, which predicts a chosen percentile of what the customer will pay. Raising the percentile makes bids more aggressive.",
          "We engineered pricing features from how generators lose value: a brand tier (premium, mid-range, budget), a brand × age interaction, age squared to capture faster depreciation in early years, and the median price in each service zone.",
          "At the 65th percentile, the model had the lowest mean absolute error of the models we tested and captured the highest share of willingness to pay, 97.3%.",
        ],
        figures: [
          {
            kind: "table",
            title: "Pricing models on the validation set",
            head: ["Model", "RMSE", "Notes"],
            rows: [
              ["LightGBM, quantile 0.65", "0.0677", "Lowest MAE ($31.61), 97.3% of willingness to pay captured"],
              ["Random forest", "0.0673", "Close on RMSE, less smooth quantile estimates"],
              ["Ridge regression", "0.0725", "Validation R² of 0.496, missed non-linear effects"],
            ],
          },
        ],
      },
      {
        title: "Bidding policy",
        paras: [
          "Quote only if the fraud probability is below a threshold. Then check confidence: we compared the pricing model's predictions at the 5th and 20th percentiles, and skipped the request when they were too far apart. Otherwise, bid at the chosen percentile.",
          "After each round we studied the top teams and tuned three settings: the pricing percentile, the fraud threshold and the confidence threshold.",
        ],
        figures: [
          {
            kind: "table",
            title: "How the policy changed, round by round",
            head: ["Round", "Pricing percentile", "Fraud threshold", "Confidence filter", "Result"],
            rows: [
              ["1 – 3", "0.20", "0.65", "None", "Bottom half"],
              ["4", "0.50", "0.60", "20%", "4th place"],
              ["5", "0.60", "0.60", "20%", "Overbid, reverted"],
              ["6", "0.50", "0.60", "25%", "2nd place"],
              ["7", "0.50", "0.60", "15%", "Prices still too low"],
              ["8", "0.40", "0.60", "15%", "Results dropped"],
              ["9", "0.45", "0.60", "20%", "Low win rate"],
              ["Final", "0.65", "0.60", "20%", "3rd place"],
            ],
          },
        ],
      },
      {
        title: "The result",
        paras: [
          "We finished 3rd after starting in the bottom half. The confidence filter was our most effective tool: it made us selective in a way our models alone could not.",
          "The main lesson was that the quality of each bid mattered more than the number of bids. With more time, we would improve the features and train the policy to bid only where the model reliably prices just below willingness to pay.",
        ],
      },
    ],
    tools: ["Python", "LightGBM", "Quantile regression", "Feature engineering", "Pandas"],
  },
  {
    slug: "carpooling-startup",
    title: "Carpooling app",
    summary: "A carpooling startup for university students that I co-founded, taken from idea to a working app.",
    overview:
      "I co-founded a carpooling startup for university students. We ran the market and feasibility analysis, designed the revenue model, prototyped the interface in Figma and built the app, then brought it together in an investor-ready plan.",
    meta: [
      { label: "Name", value: "[ADD STARTUP NAME]" },
      { label: "When", value: "[ADD DATES]" },
      { label: "Team", value: "[ADD TEAM SIZE]" },
      { label: "My role", value: "Co-founder" },
    ],
    sections: [
      { title: "The idea", paras: ["[ADD THE PROBLEM THE APP SOLVES, IN ONE OR TWO SENTENCES]"] },
      {
        title: "The business",
        paras: [
          "We ran an end-to-end market and feasibility analysis to size the opportunity, then designed the revenue model: how the app earns money from each ride.",
        ],
      },
      {
        title: "The product",
        paras: [
          "We designed the full interface in Figma, then built the app from that prototype.",
          "[ADD WHAT YOU BUILT IT WITH AND ONE FEATURE YOU ARE PROUD OF]",
        ],
      },
      {
        title: "The pitch",
        paras: ["We brought the analysis, the revenue model and the product together in an investor-ready plan."],
      },
    ],
    tools: ["Market analysis", "Revenue modelling", "Figma", "[ADD APP TECH]"],
  },
];

// ------------------------------------------------------------
//  EXPERIENCE (newest first)
//  Leave `sections` out to show the title only, with no page.
// ------------------------------------------------------------
export type Role = {
  slug: string;
  role: string;
  org: string;
  dates: string;
  work?: string; // the title of what you worked on
  summary?: string;
  sections?: Section[];
};

export const experience: Role[] = [
  {
    slug: "sns-global",
    role: "Supply Chain Consulting Intern",
    org: "SNS Global",
    dates: "Jul – Aug 2026",
  },
  {
    slug: "research-assistant",
    role: "Research Assistant",
    org: "Industrial Engineering and Management, AUB",
    dates: "Sep 2025 – present",
    work: "Managing panic attacks with wearable devices",
    summary: "Turning what patients told us into requirements for a panic attack monitoring watch.",
    sections: [
      {
        title: "The project",
        paras: [
          "The research looks at how a wearable device, a watch that monitors for panic attacks, could help people manage them.",
        ],
      },
      {
        title: "My part",
        paras: [
          "I took findings from more than 20 patient interviews, pulled out what they had in common, and translated them into product requirements.",
          "From those, I formed hypotheses the team can test: which kinds of alerts patients prefer, when notifications should arrive, and which features matter most.",
        ],
      },
      { title: "Where it stands", paras: ["[ADD CURRENT STAGE OR NEXT STEP, IF YOU WANT TO SHARE]"] },
    ],
  },
  {
    slug: "beycom",
    role: "Project Intern",
    org: "Beycom",
    dates: "Aug – Sep 2025",
    work: "Market entry strategy for the MENA region",
    summary: "Shaping Beycom's strategy for expanding into new markets in the region.",
    sections: [
      {
        title: "The question",
        paras: [
          "Beycom was planning to expand into the wider Middle East and North Africa. [ADD ONE LINE ON WHAT BEYCOM DOES] The question was which markets to enter, and whether the move made financial sense.",
        ],
      },
      {
        title: "My part",
        paras: [
          "I worked on the market entry strategy: assessing candidate markets, weighing the financial risks of each, and checking whether the costs of entering were feasible.",
        ],
      },
      { title: "Outcome", paras: ["The work supported Beycom's launch into two new international markets."] },
    ],
  },
];

export const education = [
  {
    title: "Bachelor of Engineering, Industrial Engineering and Management",
    org: "American University of Beirut",
    dates: "2023 – 2027",
  },
];

export const awards = [
  { place: "1st", name: "AUB x 180DC Case Competition", year: "2026" },
  { place: "2nd", name: "AUB x Visa Case Competition", year: "2026" },
  { place: "1st", name: "AUB Industrial Engineering Society Case Competition", year: "2025" },
];

export const skills = [
  {
    group: "Modelling and analytics",
    items: ["Python (Pandas)", "LightGBM", "Arena simulation", "Minitab", "Excel"],
  },
  { group: "Tools", items: ["Figma", "MS Project", "Microsoft Office", "Lyzr", "AutoCAD"] },
  { group: "Languages", items: ["Arabic (native)", "English (fluent)", "French (intermediate)"] },
];

export const beyondWork =
  "Outside work: chess, hiking, outdoor photography, swimming, basketball, ping-pong and piano.";
