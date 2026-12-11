export const defaultFaqs = [
  {
    question: "What services does Yash Digital Agency provide?",
    answer:
      "We are a full-service digital agency offering high-retention video editing, graphic designing & branding, custom Next.js & MERN software development, 100% On-Page & Technical SEO, and end-to-end social media management.",
  },
  {
    question: "How fast can you deliver video editing projects?",
    answer:
      "Short-form Instagram Reels and YouTube Shorts are delivered within 24 to 48 hours. Long-form YouTube videos, documentaries, and ad campaigns typically take 3 to 5 business days depending on motion graphics complexity.",
  },
  {
    question: "What tech stack do you use for websites and software?",
    answer:
      "We build modern, high-speed web applications using Next.js (App Router), React, TypeScript, Tailwind CSS, Node.js, Express, and MongoDB—ensuring 95+ Core Web Vitals and enterprise-grade scalability.",
  },
  {
    question: "Do you provide 100% On-Page and Technical SEO with websites?",
    answer:
      "Yes. Every website we build includes semantic HTML hierarchy, dynamic metadata, Open Graph tags, JSON-LD structured schema, automated XML sitemaps, robots.txt, and fast image optimization right from day one.",
  },
  {
    question: "Can you manage our entire social media from scratch?",
    answer:
      "Absolutely. Our social media management covers niche research, viral hook scripting, video editing, carousel & thumbnail design, consistent multi-platform scheduling, and weekly growth analytics.",
  },
  {
    question: "Will our website and creatives be 100% mobile-friendly?",
    answer:
      "Yes, we follow a mobile-first UI/UX approach. Every website, landing page, and social creative is tested across mobile, tablet, and desktop viewports for crisp readability and fast loading.",
  },
  {
    question: "How long does it take to see results from SEO & Digital Marketing?",
    answer:
      "Paid Meta and Google ad campaigns start generating qualified leads within the first 7 to 14 days. Organic SEO rankings and compounding search traffic typically show strong upward momentum within 60 to 90 days.",
  },
  {
    question: "How do your engagement models work — fixed project or monthly retainer?",
    answer:
      "We offer both. Websites, software builds, and brand identities are structured as transparent fixed-scope projects, while video editing, SEO, and social media management are available as flexible monthly growth retainers.",
  },
  {
    question: "How many revisions are included in design and video edits?",
    answer:
      "We include up to 2 to 3 structured revision rounds per deliverable to ensure the final output matches your exact brand vision without slowing down your launch timeline.",
  },
  {
    question: "Do you work with clients outside India or internationally?",
    answer:
      "Yes, we work with startups, creators, and businesses across India, the US, UK, UAE, and globally with smooth async communication via WhatsApp, Slack, and scheduled Zoom calls.",
  },
  {
    question: "Do I get full ownership of the code, designs, and raw files?",
    answer:
      "100%. Once the project is completed, you own full rights to your GitHub repository, domain, database, brand assets, and final edited videos with zero vendor lock-in.",
  },
  {
    question: "How do we get started with Yash Digital Agency?",
    answer:
      "Simply click 'Claim Free Growth Audit' or message us directly on WhatsApp. We will schedule a free 15-minute discovery call within 24 hours to audit your goals and share a custom roadmap.",
  },
].map((faq, index) => ({ ...faq, id: `q${index + 1}` }));
