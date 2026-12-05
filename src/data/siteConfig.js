// EDIT EVERYTHING HERE: text, prices, services, contact details.
export const brand = {
  name: "Nivetha Web Studio",
  tagline: "Websites That Make Your Ideas Look Professional.",
  year: new Date().getFullYear(),
};

export const contact = {
  // TODO: replace with your real details
  email: "nivetha04.nivi@gmail.com",
  whatsappNumber: "+916383237342", // country code + number, no "+" or spaces
  whatsappMessage: "Hi Nivetha Web Studio, I would like a website quote.",
  location: "Tamil Nadu, India",
};

export const nav = [
  ["Services", "services"], ["Pricing", "pricing"], ["Work", "work"],
  ["Process", "process"], ["FAQ", "faq"], ["Contact", "contact"],
];

export const hero = {
  eyebrow: "Freelance Web Design & Development",
  headline: "Modern Websites. Meaningful Digital Experiences.",
  subheading: "We design and develop responsive, professional websites for individuals, startups and businesses.",
};

export const about = {
  title: "Hi, I'm Nivetha.",
  paragraphs: [
    "I'm a final-year B.Tech Information Technology student and freelance web developer. I build clean, fast websites that help people and businesses present themselves with confidence.",
    "Every project starts with understanding your goals, then moves through careful design and development, so the finished site feels like yours and works well on every screen.",
  ],
  skills: ["React.js", "JavaScript", "HTML", "CSS", "Node.js", "Express.js", "MySQL", "MongoDB"],
  // Put your photo in /public (e.g. /public/nivetha.jpg) and set: "/nivetha.jpg"
  photo: "/nivetha.png",
  photoAlt: "Portrait of Nivetha, founder of Nivetha Web Studio",
};

export const services = [
  { name: "Personal Portfolio Websites", price: "₹2,499", desc: "A polished personal site that tells your story and showcases your work.", features: ["Custom design", "About & projects pages", "Contact section", "Mobile-first layout"] },
  { name: "Student & Professional Portfolios", price: "₹2,499", desc: "Stand out in placements and job applications with a portfolio built for recruiters.", features: ["Resume & skills showcase", "Project case studies", "Social links", "SEO basics"] },
  { name: "Small Business Websites", price: "₹5,999", desc: "Establish a trustworthy online presence for your local or growing business.", features: ["Multi-section site", "Services & gallery", "Enquiry form", "Google Maps ready"] },
  { name: "Corporate Websites", price: "₹8,999", desc: "Professional multi-page websites that reflect your company's credibility.", features: ["Multi-page structure", "Team & company pages", "Brand-aligned design", "Performance tuned"] },
  { name: "Landing Pages", price: "₹1,999", desc: "Focused single pages designed to convert visitors into enquiries.", features: ["Conversion-focused layout", "Clear call-to-action", "Fast loading", "Lead form"] },
  { name: "E-commerce Websites", price: "₹12,999", desc: "Online stores with product browsing, cart flow and order handling.", features: ["Product catalogue", "Cart & checkout flow", "Admin product management", "Responsive store UI"] },
  { name: "Restaurant & Salon Websites", price: "₹5,999", desc: "Menus, services, galleries and booking enquiries made beautiful.", features: ["Menu / service pages", "Photo gallery", "Booking enquiry", "Opening hours & map"] },
  { name: "Custom Web Applications", price: "Quotation based", desc: "Tailor-made web apps built around your exact workflow.", features: ["React + Node.js", "Database integration", "Authentication", "Scalable structure"] },
  { name: "Admin Dashboards & Management Systems", price: "Quotation based", desc: "Manage data, users and records through a clear, secure dashboard.", features: ["Role-based access", "Data tables & forms", "Reports & charts", "MySQL / MongoDB"] },
];

export const pricing = {
  note: "Final pricing depends on your requirements. Domain, hosting and paid integrations are separate unless explicitly included in your quote.",
  packages: [
    { name: "Landing Page", price: "₹1,999", suffix: "onwards", features: ["Single page", "Responsive design", "Contact form"] },
    { name: "Student Portfolio", price: "₹2,499", suffix: "onwards", features: ["Up to 4 sections", "Projects & skills", "Resume link"] },
    { name: "Professional Portfolio", price: "₹3,999", suffix: "onwards", features: ["Custom design", "Project case studies", "Basic SEO"], featured: true },
    { name: "Business Website", price: "₹5,999", suffix: "onwards", features: ["Up to 5 pages", "Enquiry form", "Social integration"] },
    { name: "Business Plus", price: "₹8,999", suffix: "onwards", features: ["More pages & features", "Advanced layout", "Performance tuning"] },
    { name: "E-commerce", price: "₹12,999", suffix: "onwards", features: ["Product catalogue", "Cart flow", "Admin panel"] },
    { name: "Custom Applications", price: "Quotation", suffix: "based", features: ["Tailored scope", "Backend & database", "Agreed milestones"] },
  ],
};

export const projectsNote = "These are demo concepts created to showcase my design and development style. They are not paid client projects. Real case studies will replace them as projects are completed.";
export const projects = [
  { title: "Glow Beauty Studio", type: "Salon website concept", tags: ["React", "Booking enquiry"], from: "#9A7BFF", to: "#E9E1FF", link: "" },
  { title: "TasteHub Restaurant", type: "Restaurant website concept", tags: ["Menu", "Gallery"], from: "#5B3CC4", to: "#9A7BFF", link: "" },
  { title: "Personal Portfolio Demo", type: "Portfolio template", tags: ["React", "Responsive"], from: "#17152A", to: "#5B3CC4", link: "" },
  { title: "Trendora E-commerce", type: "Online store concept", tags: ["Cart flow", "Admin"], from: "#9A7BFF", to: "#17152A", link: "" },
  { title: "Student Management Dashboard", type: "Dashboard concept", tags: ["Node.js", "MySQL"], from: "#E9E1FF", to: "#5B3CC4", link: "" },
];

export const process = [
  { title: "Requirement", text: "We discuss your goals, audience, content and budget." },
  { title: "Planning", text: "Sitemap, features, timeline and a clear written quote." },
  { title: "Design", text: "Layouts and visual style shared for your feedback." },
  { title: "Development", text: "Clean, responsive code built to load fast." },
  { title: "Testing", text: "Checks across phones, tablets and browsers." },
  { title: "Deployment", text: "Launch, domain connection and a handover walkthrough." },
];

export const faqs = [
  { q: "How much does a website cost?", a: "Prices start from ₹1,999 for a landing page. The final cost depends on pages, features and design needs. You get a clear written quote before work begins." },
  { q: "How long does delivery take?", a: "Simple landing pages and portfolios usually take a few days to two weeks. Larger sites and applications take longer. A timeline is agreed in your quote." },
  { q: "How many revisions are included?", a: "Each package includes a reasonable number of revision rounds, agreed in your quote. Major scope changes are quoted separately." },
  { q: "Do I need to buy a domain?", a: "Yes. Domain registration is separate unless explicitly included. I can help you choose and connect one." },
  { q: "What about hosting?", a: "Hosting is separate unless included in your quote. Many sites can be hosted on free or low-cost platforms, and I will recommend what suits you." },
  { q: "How do payments work?", a: "Payment terms are agreed in writing before starting, typically an advance to begin and the balance before final handover." },
  { q: "Do you offer maintenance and support?", a: "Yes. Short post-launch support is available, and ongoing maintenance for updates and fixes can be arranged separately." },
];

export const formOptions = {
  websiteTypes: ["Personal portfolio", "Student / professional portfolio", "Small business website", "Corporate website", "Landing page", "E-commerce website", "Restaurant / salon website", "Custom web application", "Admin dashboard / management system", "Not sure yet"],
  budgets: ["Under ₹3,000", "₹3,000 – ₹6,000", "₹6,000 – ₹12,000", "₹12,000 – ₹25,000", "₹25,000+", "Need a quotation"],
  methods: ["Email", "WhatsApp", "Phone call"],
};
