// Sample placeholder projects. Replace with real ICW Technologies case studies.
export type WorkCategory = "Social Media" | "Brand Identity" | "Websites" | "Performance Campaigns" | "Creative Content";
export const workCategories: WorkCategory[] = ["Social Media", "Brand Identity", "Websites", "Performance Campaigns", "Creative Content"];

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: WorkCategory;
  year: string;
  summary: string;
  overview: string;
  challenge: string;
  approach: string;
  execution: string[];
  results: string | null;
  palette: [string, string];
};

export const projects: Project[] = [
  { slug: "sample-wellness-social", title: "A calmer feed for a wellness brand", client: "Sample Project — Wellness Studio", category: "Social Media", year: "Sample",
    summary: "Placeholder case study showing how a social refresh is presented.",
    overview: "This is a sample layout. It shows how a social media project will be presented once real ICW work is added.",
    challenge: "Describe the client's starting point here — for example an inconsistent feed and unclear content pillars.",
    approach: "Explain the creative idea: content pillars, visual language and tone of voice.",
    execution: ["Content pillar framework", "Carousel and reel templates", "30-day launch calendar", "Community guidelines"],
    results: null, palette: ["sky-soft", "sky"] },
  { slug: "sample-fintech-identity", title: "Identity system for a modern finance startup", client: "Sample Project — Fintech", category: "Brand Identity", year: "Sample",
    summary: "Placeholder case study for a brand identity project.",
    overview: "A sample brand identity case study layout, ready for real project details.",
    challenge: "Outline the brand problem — such as a name and look that didn't build trust.",
    approach: "Explain the positioning and the visual idea behind the identity.",
    execution: ["Positioning workshop", "Logo and wordmark", "Colour and type system", "Brand guidelines"],
    results: null, palette: ["sky-accent", "sky-deep"] },
  { slug: "sample-architecture-website", title: "A portfolio website for an architecture studio", client: "Sample Project — Architecture", category: "Websites", year: "Sample",
    summary: "Placeholder case study for a website design and build.",
    overview: "A sample website case study layout.",
    challenge: "Describe what wasn't working on the previous site.",
    approach: "Explain the structure, design direction and technology choices.",
    execution: ["Sitemap and wireframes", "Visual design", "Responsive build", "SEO-ready launch"],
    results: null, palette: ["sky-ice", "sky-bright"] },
  { slug: "sample-retail-campaign", title: "Seasonal performance campaign for a retailer", client: "Sample Project — Retail", category: "Performance Campaigns", year: "Sample",
    summary: "Placeholder case study for a paid media campaign.",
    overview: "A sample performance campaign case study layout.",
    challenge: "Describe the campaign goal and constraints.",
    approach: "Explain channel mix, audiences and creative testing plan.",
    execution: ["Google Search & Shopping", "Meta prospecting and retargeting", "Creative testing", "Weekly optimisation"],
    results: null, palette: ["sky", "sky-deep"] },
  { slug: "sample-food-content", title: "Short-form video series for a food brand", client: "Sample Project — Food & Beverage", category: "Creative Content", year: "Sample",
    summary: "Placeholder case study for a creative content series.",
    overview: "A sample creative content case study layout.",
    challenge: "Describe the content gap the brand faced.",
    approach: "Explain the series concept and format.",
    execution: ["Series concept", "Scripts and storyboards", "Shoot and edit", "Platform cut-downs"],
    results: null, palette: ["sky-soft", "sky-bright"] },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
