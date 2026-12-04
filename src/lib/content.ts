// All site copy, taken from the original "Neil Stern" page.
// Edit text here; components only handle layout.

export const site = {
  name: "Neil Stern",
  tagline: "Board director · Retail executive",
  email: "neilstern@gmail.com",
  location: "Los Angeles, California",
  year: 2026,
};

// Free Unsplash photos (https://unsplash.com/license)
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;
export const images = {
  produce: u("1542838132-92c53300491e"),
  market: u("1488459716781-31db52582fe9"),
  aisle: u("1604719312566-8912e9227c6a"),
  vineyard: u("1506377247377-2a5b3b417ebb"),
  keynote: u("1540575467063-178a50c2df87"),
  justice: u("1589829545856-d10d557cf95f"),
  library: u("1505664194779-8beaceb93744"),
  books: u("1481627834876-b7833e8f5570"),
  office: u("1497366216548-37526070297c"),
  meeting: u("1556761175-5973dc0f32e7"),
  aisleBright: u("1578916171728-46686eac8d58"),
  handshake: u("1521791136064-7986c2920216"),
  boardroom: u("1431540015161-0bf868a2d407"),
};

export type NavItem = { href: string; label: string; summary: string; image: string };

export const nav: NavItem[] = [
  {
    href: "/board-service",
    label: "Board service",
    summary:
      "Director across grocery, distribution and logistics, with M&A, multi-banner and listed-parent governance experience.",
    image: images.boardroom,
  },
  {
    href: "/experience",
    label: "Experience",
    summary:
      "Founding CEO of Good Food Holdings, CEO of Shafer Vineyards and 34 years as Senior Partner at McMillanDoolittle.",
    image: images.vineyard,
  },
  {
    href: "/advisory",
    label: "Advisory",
    summary:
      "Strategy, acquisitions and leadership advice for boards, owners and management teams in retail and food.",
    image: images.meeting,
  },
  {
    href: "/expert-witness",
    label: "Expert witness",
    summary:
      "Retained in federal litigation and commercial arbitration on how the food retail industry competes.",
    image: images.justice,
  },
  {
    href: "/insights",
    label: "Insights",
    summary:
      "Two books from John Wiley & Sons, 170+ articles including Forbes, and keynotes at major industry conventions.",
    image: images.keynote,
  },
];

export const hero = {
  eyebrow: "Board director · Retail executive",
  title: "Accomplished global retail executive with a focus on the food industry.",
  lede:
    "Former CEO of Good Food Holdings, five premium and natural grocery banners from Seattle to San Diego, and of Shafer Vineyards. Thirty-five years of strategy work with many of the best-known names in retail. I am now taking on board and advisory roles.",
  badges: [
    "Former CEO, Good Food Holdings",
    "FMI Board of Directors",
    "Chairman, Ebeltoft Group",
    "35+ years in retail",
  ],
};

export const facts = [
  { value: "$1.4B → $1.8B", label: "Good Food Holdings revenue, 2020 to 2025" },
  { value: "$49M → $75M+", label: "EBITDA over the same period (trailing twelve months)" },
  { value: "5 banners", label: "Assembled through acquisition and run on shared systems" },
  { value: "35+ years", label: "In retail strategy, operations and governance" },
];

export const board = {
  label: "Board service",
  title: "What I bring to a boardroom",
  intro:
    "I have sat on both sides of the table: as the operator who answers to a board and as a director on boards across grocery, distribution and logistics. I know what good information looks like when a decision is due.",
  strengths: [
    {
      icon: "handshake",
      title: "M&A from origination to integration",
      body: "Led the acquisitions that assembled Good Food Holdings, then the purchase of Shafer Vineyards and two add-on vineyard deals. I have run target selection, diligence, negotiation, close and the integration that follows.",
    },
    {
      icon: "store",
      title: "Multi-banner operations",
      body: "Centralized systems and processes across five distinct banners while keeping each one local. Built a leadership structure with real bench strength behind it.",
    },
    {
      icon: "building",
      title: "Accountability to a listed parent",
      body: "Good Food Holdings reports into E-Mart, South Korea's largest retailer, which is listed on the KOSPI. I have worked inside that reporting and governance relationship.",
    },
    {
      icon: "chart",
      title: "Public-company exposure as an adviser",
      body: "Decades of strategy engagements for major listed retailers and consumer companies, including work with their boards and management teams through sales and restructurings.",
    },
  ],
  current: [
    { name: "Northeast Grocers", note: "Board of Directors" },
    { name: "Imperial Distributors", note: "Board of Directors" },
    { name: "Vroom Delivery", note: "Board of Directors" },
    { name: "FMI · The Food Industry Association", note: "Board of Directors, 2023 to present" },
  ],
  former: [
    { name: "Good Food Holdings", note: "Board of Directors, 2020 to 2026" },
    { name: "Shafer Vineyards", note: "Board of Directors, 2022 to 2025" },
  ],
  leadership: [
    { name: "Ebeltoft Group", note: "Chairman of the global retail consultancy network" },
  ],
};

export const experience = {
  label: "Experience",
  title: "Operator, adviser, author",
  roles: [
    {
      years: "2020 – 2026",
      title: "Chief Executive Officer",
      org: "Good Food Holdings",
      points: [
        "Recruited as founding CEO of a portfolio of premium and natural grocery banners: Bristol Farms, Lazy Acres, Metropolitan Market, New Seasons Market and New Leaf Community Markets.",
        "Grew revenue 29%, from $1.4B in 2020 to $1.8B in 2025, and lifted EBITDA 53%, from $49M to more than $75M on a trailing basis.",
        "Led the acquisition strategy and execution that built the portfolio, through integration.",
        "Centralized enterprise systems across five banners and built a next-generation leadership structure.",
      ],
    },
    {
      years: "2022 – 2025",
      title: "Chief Executive Officer",
      org: "Shafer Vineyards, Napa Valley",
      points: [
        "Directed the 2021 acquisition of this family-owned winery: rationale, diligence, negotiation and close.",
        "Ran the business for three years, covering production, hospitality, distribution and brand, and completed two add-on vineyard acquisitions.",
      ],
    },
    {
      years: "1986 – 2020",
      title: "Senior Partner",
      org: "McMillanDoolittle",
      points: [
        "Thirty-four years advising retailers on strategy, competitive positioning and new concepts, from regional chains to the largest companies in the industry.",
        "Led the firm's food retail practice. Chaired the Ebeltoft Group, a network of independent retail consultancies in 21 countries.",
        "Author of Winning at Retail and Greentailing and Other Revolutions in Retail. Keynote speaker at major industry conventions.",
      ],
    },
  ],
  education: [
    "Columbia University, B.A., 1986",
    "Kellogg School of Management, Northwestern University, Executive Education",
  ],
};

export const advisory = {
  label: "Advisory",
  title: "Strategic advice for retail and food companies",
  intro:
    "I work with boards, owners and management teams on the decisions that change a company's direction. Engagements are short and focused, and I stay involved through the outcome.",
  services: [
    {
      icon: "compass",
      title: "Strategy and new concepts",
      body: "Strategic planning, format and concept development, and market expansion for grocery, convenience and specialty retail.",
    },
    {
      icon: "target",
      title: "Acquisitions and investors",
      body: "Evaluating targets, shaping the thesis and planning integration for operators and investors entering or consolidating food retail.",
    },
    {
      icon: "users",
      title: "Performance and leadership",
      body: "Operating-model design across banners, enterprise systems and leadership development.",
    },
  ],
  clients: [
    { names: "Walmart, Kroger, Casey's General Store", note: "Strategy, repositioning and growth planning" },
    { names: "Publix, Harris Teeter, Price Chopper", note: "Formats, market expansion, pricing and loyalty; relationships of 10 to 20 years" },
    { names: "Winn-Dixie, Roundy's, The Fresh Market, Tops", note: "Strategy through restructurings and sales" },
    { names: "Ben & Jerry's (Unilever), E-Mart", note: "Global retail strategy and U.S. entry" },
  ],
};

export const expert = {
  label: "Expert witness",
  title: "Retail industry testimony",
  intro:
    "I have been retained as an expert in federal litigation and in commercial arbitration. I give plain, well-supported opinions on how the food retail industry competes and what works.",
  areas: [
    {
      title: "Industry practice",
      body: "Competitive dynamics, formats, pricing and promotion, and how retailers respond to new entrants.",
    },
    {
      title: "Loyalty and marketing programs",
      body: "Why programs exist, how they are measured, and how to judge their value to a chain.",
    },
    {
      title: "Rebuttal",
      body: "Reviewing opposing expert analysis and testing its assumptions against industry evidence.",
    },
  ],
  note: "Testimony history and a current expert CV are available on request to counsel.",
};

export const insights = {
  label: "Insights",
  title: "Writing and speaking",
  intro:
    "Forbes contributor for five years, with more than 170 articles across Forbes, Supermarket News and other trade publications between 2014 and 2020, a decade of annual Retail Innovations reports for the Ebeltoft Group, and two books published by John Wiley & Sons.",
  books: [
    { year: "2004", title: "Winning at Retail", note: "John Wiley & Sons, with Will Ander" },
    { year: "2009", title: "Greentailing and Other Revolutions in Retail", note: "John Wiley & Sons, with Will Ander" },
    { year: "2010–20", title: "Retail Innovations and Global Retail Trends & Innovations", note: "Annual Ebeltoft Group reports" },
  ],
  keynotes: [
    { audience: "National Grocers Association, FMI, NACS", topic: "Future of retail and food retail trends" },
    { audience: "Private Label Manufacturers Association, GroceryShop", topic: "Format innovation and private label" },
    { audience: "American Meat Council, C&S Wholesale Grocers, Emory University", topic: "Industry and executive audiences" },
  ],
};

export const contact = {
  label: "Get in touch",
  title: "Let's talk",
  body: "For board searches, advisory work or expert engagements, write to me directly. Search firms and counsel are welcome.",
  topics: ["Board search", "Advisory engagement", "Expert witness", "Speaking", "Other"],
};

/* ---------- Added sections (modelled on the reference site) ---------- */

export const whyMe = {
  label: "Why boards work with me",
  title: "Why boards and companies work with me",
  points: [
    "I have sat on both sides of the table: as the operator who answers to a board and as a director.",
    "I have run M&A from origination to integration: target selection, diligence, negotiation, close and integration.",
    "I have centralized systems across five distinct banners while keeping each one local.",
    "I have worked inside the reporting and governance relationship with a KOSPI-listed parent, E-Mart.",
    "I have spent decades advising major listed retailers, their boards and management teams through sales and restructurings.",
    "I know what good information looks like when a decision is due.",
  ],
};

export const credentials = {
  label: "Credentials",
  title: "Credentials and publications",
  academic: experience.education,
  publications: [
    "Winning at Retail (John Wiley & Sons, 2004)",
    "Greentailing and Other Revolutions in Retail (John Wiley & Sons, 2009)",
    "Forbes contributor; 170+ articles, 2014 to 2020",
    "Annual Retail Innovations reports for the Ebeltoft Group, 2010 to 2020",
  ],
  leadership: [
    "Chairman, Ebeltoft Group: independent retail consultancies in 21 countries",
    "Board of Directors, FMI · The Food Industry Association, 2023 to present",
    "Keynote speaker: National Grocers Association, FMI, NACS, GroceryShop",
  ],
};

export const expertSettings = {
  label: "Engagements",
  title: "Where I have testified",
  items: [
    {
      title: "Federal litigation",
      body: "Retained as an expert in federal litigation on how the food retail industry competes.",
    },
    {
      title: "Commercial arbitration",
      body: "Retained as an expert in commercial arbitration, giving plain, well-supported opinions.",
    },
    {
      title: "Testimony history and CV",
      body: "Testimony history and a current expert CV are available on request to counsel.",
    },
  ],
};

export const faqs = [
  {
    q: "What kind of board roles are you considering?",
    a: "I am now taking on board and advisory roles. I currently serve on the boards of Northeast Grocers, Imperial Distributors, Vroom Delivery and FMI · The Food Industry Association, across grocery, distribution and logistics.",
  },
  {
    q: "Do you work with executive search firms?",
    a: "Yes. For board searches, write to me directly. Search firms are welcome.",
  },
  {
    q: "What does an advisory engagement look like?",
    a: "Engagements are short and focused, and I stay involved through the outcome. I work with boards, owners and management teams on strategy and new concepts, acquisitions and investors, and performance and leadership.",
  },
  {
    q: "Which companies have you advised?",
    a: "Selected relationships include Walmart, Kroger, Casey's General Store, Publix, Harris Teeter, Price Chopper, Winn-Dixie, Roundy's, The Fresh Market, Tops, Ben & Jerry's (Unilever) and E-Mart; some relationships have lasted 10 to 20 years.",
  },
  {
    q: "What types of matters do you take on as an expert witness?",
    a: "I have been retained in federal litigation and commercial arbitration on industry practice (competitive dynamics, formats, pricing and promotion), loyalty and marketing programs, and rebuttal of opposing expert analysis.",
  },
  {
    q: "Can counsel get your expert CV and testimony history?",
    a: "Yes. Testimony history and a current expert CV are available on request to counsel. Use the form or email me directly.",
  },
  {
    q: "Do you speak at conferences and corporate events?",
    a: "Yes. I have given keynotes for the National Grocers Association, FMI, NACS, the Private Label Manufacturers Association, GroceryShop, the American Meat Council, C&S Wholesale Grocers and Emory University, on the future of retail, food retail trends, format innovation and private label.",
  },
  {
    q: "Where are you based?",
    a: "Los Angeles, California.",
  },
];

export const footerTags = [
  "Board service",
  "M&A and integration",
  "Multi-banner operations",
  "Retail strategy",
  "Expert testimony",
  "Keynote speaking",
];
