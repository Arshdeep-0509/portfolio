import type { IconName } from "@/content/services";
import { siteConfig } from "@/content/site";

/**
 * Copy for /about.
 * Everything in [SQUARE_BRACKETS] must be replaced by the owner with real facts before launch —
 * the page marks these placeholders so nothing invented goes live by accident.
 */

export const aboutContent = {
  seo: {
    title: `About ${siteConfig.name} — Full-Stack, AI and DevOps Studio in Bengaluru, India`,
    description: `${siteConfig.name} is a full-stack, AI and DevOps studio in Bengaluru, India that helps founders turn ideas into dependable products.`,
  },

  why: {
    title: `Why ${siteConfig.name}`,
    paragraphs: [
      "Polaris, the north star, is the one fixed point sailors steer by; stride is steady forward motion. Together: moving forward, guided by the north star.",
      "It's how every project runs: a clear target (the smallest version that wins users), steady progress (a working build every one to two weeks), no detours (spend only where it pays back).",
    ],
  },

  opening: {
    label: "About",
    title: "One studio for the whole build",
    text: "Founders and growing companies get one accountable team across design, code and hosting — along with the true answer, even when it isn't the handy one.",
    lead: `${siteConfig.name} builds business automation that frees you to grow.`,
    cta: { label: "Book a free call" },
    availability: {
      available: "Available for new projects",
      limited: "Limited availability",
      booked: "Booked for now",
    },
  },

  values: {
    id: "values",
    label: "Values",
    title: "Five things we hold to",
    lines: [
      {
        word: "Ownership.",
        text: "Your product gets treated like our own; if it breaks at launch, it's our problem too.",
      },
      {
        word: "Clarity.",
        text: "Readable code, uncluttered design and straightforward updates — you're never left wondering.",
      },
      {
        word: "Pace with care.",
        text: "Automated checks and careful review are what let us go quickly without skipping steps.",
      },
      {
        word: "Honesty.",
        text: "Dates we can keep, trade-offs out in the open and bad news shared early.",
      },
      {
        word: "The long view.",
        text: "Decisions serve the product two years from now as much as the demo next Friday.",
      },
    ],
  },

  toolbox: {
    id: "toolbox",
    label: "Toolbox",
    title: "Four kinds of skill, under one roof",
    emphasis: "one roof",
    pillars: [
      {
        icon: "Route",
        title: "Product and UX judgement",
        text: "Narrowing an ambitious idea to a first release that makes sense to users.",
        skills: ["Discovery workshops", "User flows", "Wireframes & prototypes", "MVP scoping"],
      },
      {
        icon: "Layers",
        title: "Engineering across the stack",
        text: "Interfaces, APIs and databases built together, tested from day one.",
        skills: ["Node.js", "Python", "React", "Next.js"],
      },
      {
        icon: "Bot",
        title: "AI engineering",
        text: "Useful AI, with its accuracy tested, its behaviour logged and its bill kept low.",
        skills: ["LLM APIs", "RAG", "Agents", "Evaluation"],
      },
      {
        icon: "Cloud",
        title: "DevOps & cloud",
        text: "Self-running, well-instrumented hosting that makes each release a non-event.",
        skills: ["Docker", "Kubernetes", "CI/CD", "AWS / GCP"],
      },
    ] satisfies { icon: IconName; title: string; text: string; skills: string[] }[],
  },

  rhythm: {
    id: "rhythm",
    label: "Working rhythm",
    title: "A typical week on your project",
    emphasis: "typical week",
    week: [
      { day: "Mon", title: "Plan", text: "We agree the week's goals on the shared board." },
      { day: "Daily", title: "Async update", text: "A short written note every working day." },
      { day: "Fri", title: "Demo", text: "A build you can open, click and share." },
    ],
    tools: [
      { label: "Board", tools: "Notion, Jira or Trello" },
      { label: "Chat", tools: "Slack or WhatsApp" },
      { label: "Calls", tools: "Google Meet or Zoom" },
      { label: "Code", tools: "GitHub" },
      { label: "Design", tools: "Figma" },
    ],
    note: "If your team has favourite tools, those are the ones we'll use.",
  },

  faq: {
    id: "faq",
    label: "Questions",
    title: "Things people ask us",
    emphasis: "ask us",
    items: [
      {
        q: "Who will I be working with?",
        a: "The core work — the architecture, the code and the reasoning behind both — is done in-house, and you always have one direct point of contact. If a job needs more hands or a niche skill, like illustration or another developer, we bring in people we trust, and you're told in advance who they are and what they'll handle.",
      },
      {
        q: "Is it only startups?",
        a: "Not only startups, though they're a natural match. Smaller and mid-sized firms going online, agencies needing an engineer under their own name, and mature teams after AI or DevOps support all work well. What counts is a clear aim and a decision-maker on your side.",
      },
      {
        q: "What happens once the MVP is delivered?",
        a: "Code, documentation and accounts are handed to you, and bugs are fixed free for a set window after launch. Then we go through the numbers and choose: more features, performance and scaling, or a breather while feedback builds up. Further help is there monthly or hourly, and you're never tied in.",
      },
      {
        q: "Who owns the code and IP?",
        a: "You do. An NDA and IP assignment are signed before work begins, the code lives in a repository you own, and design files, docs and cloud accounts are in your name. Another developer or in-house team could take over with everything they need.",
      },
      {
        q: "Is the first conversation free?",
        a: "It is, and there's nothing to sign. We cover the idea, the audience and the timing, and a written scope with a price follows. If someone else would serve you better, we'll tell you — and point you to them where we can.",
      },
      {
        q: "Can you work across time zones?",
        a: "Our working day is IST, convenient for clients across India. With Europe, the Gulf, Australia or the Americas we fix a few shared hours for calls and keep the rest in writing on our project board.",
      },
    ],
  },
};
