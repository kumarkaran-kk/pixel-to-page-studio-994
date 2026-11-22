export type Post = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  sections: { heading: string; body: string }[];
};

export const posts: Post[] = [
  { slug: "social-media-trends-worth-your-time", category: "Social Media Trends", readTime: "5 min",
    title: "Social media trends actually worth your time",
    excerpt: "Not every trend deserves a slot in your calendar. Here's how to tell which ones fit your brand.",
    sections: [
      { heading: "Start with your audience, not the algorithm", body: "Trends move fast, but your customers' needs don't. Before jumping on a format, ask whether it helps you say something your audience genuinely cares about." },
      { heading: "Short-form video is a habit, not a trend", body: "Reels and shorts have become the default way many people discover brands. Treat them as a core channel with a repeatable format, not a one-off experiment." },
      { heading: "Community beats broadcast", body: "Replies, comments and DMs are where trust is built. Set aside time every day to show up in conversations, not just in the feed." },
    ] },
  { slug: "seo-basics-small-businesses-skip", category: "SEO Tips", readTime: "6 min",
    title: "The SEO basics small businesses keep skipping",
    excerpt: "Before chasing backlinks, make sure these fundamentals are working for you.",
    sections: [
      { heading: "One page, one purpose", body: "Each important page should answer one clear search intent. Trying to rank a single page for everything usually means it ranks for nothing." },
      { heading: "Speed is a ranking signal and a sales signal", body: "Slow pages lose visitors before they've read a word. Compress images, trim scripts and test on a real phone." },
      { heading: "Write titles for humans", body: "Your page title is often the first thing someone reads in search results. Make it specific, honest and worth clicking." },
    ] },
  { slug: "brand-strategy-before-logo", category: "Branding Strategies", readTime: "4 min",
    title: "Why your brand strategy should come before your logo",
    excerpt: "A logo is the signature. Strategy is the story it signs off on.",
    sections: [
      { heading: "Know what you stand for", body: "Positioning answers who you're for, what you do differently and why it matters. Without it, design decisions become guesswork." },
      { heading: "Voice is part of the identity", body: "How you write is as recognisable as how you look. Define a few clear voice principles early." },
      { heading: "Build a system, not a single mark", body: "Colours, type, imagery and layout rules make a brand feel consistent everywhere — far more than a logo alone." },
    ] },
  { slug: "digital-advertising-budget-planning", category: "Digital Advertising", readTime: "5 min",
    title: "Planning a digital ad budget without guessing",
    excerpt: "Work backwards from what a customer is worth to set a budget you can defend.",
    sections: [
      { heading: "Know your numbers", body: "Estimate the value of a new customer and how many leads it takes to win one. That tells you what you can afford to pay per lead." },
      { heading: "Leave room to learn", body: "Set aside part of your budget for testing new audiences and creative. Learning is part of the cost of growth." },
      { heading: "Track before you spend", body: "Make sure conversions are tracked accurately before you scale. Otherwise you're optimising in the dark." },
    ] },
  { slug: "content-creation-workflow", category: "Content Creation", readTime: "4 min",
    title: "A simple content workflow that doesn't burn you out",
    excerpt: "Batching, repurposing and a clear calendar make consistency far easier.",
    sections: [
      { heading: "Batch your creation", body: "Plan and produce a month of content in focused sessions instead of scrambling daily." },
      { heading: "One idea, many formats", body: "A single strong idea can become a reel, a carousel, a blog post and an email. Repurpose deliberately." },
      { heading: "Review, then refine", body: "Look at what performed each month and adjust your next calendar. Small improvements compound." },
    ] },
  { slug: "marketing-technology-stack", category: "Marketing Technology", readTime: "6 min",
    title: "Choosing a marketing tech stack that fits your team",
    excerpt: "More tools rarely mean better marketing. Start with the workflows you actually have.",
    sections: [
      { heading: "Map your workflow first", body: "List how leads arrive, who follows up and how you report. Then choose tools that support those steps." },
      { heading: "Integrations matter more than features", body: "A tool that connects cleanly to your CRM and website is worth more than one with a long feature list." },
      { heading: "Own your data", body: "Make sure you can export your contacts and analytics. Your data should outlast any single platform." },
    ] },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
