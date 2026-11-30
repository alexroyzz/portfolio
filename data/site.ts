export const site = {
  name: "Deepak",
  title: "Full Stack Developer",
  location: "Delhi, India",
  education: "BCA, MDU — 2026",
  email: "deepakkumar.contect@gmail.com",
  gmailComposeUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=deepakkumar.contect@gmail.com",
  github: "https://github.com/alexroyzz",
  githubHandle: "@alexroyzz",
  linkedin: "https://linkedin.com/in/deepaklinkdin",
  linkedinHandle: "in/deepaklinkdin",
  headline: {
    before: "I build real-world web products that turn ideas into ",
    accent: "business.",
  },
  intro:
    "I'm Deepak, a full-stack developer specialising in React, Next.js, Node.js, Express and MongoDB. I've launched live e-commerce and B2B wholesale platforms for real clients \u2014 with fast APIs, secure payment and authentication workflows, and admin tools the owner can run without a developer.",
  availability: "Available for freelance & full-time roles",
} as const

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Education", href: "/education" },
  { label: "Contact", href: "/contact" },
] as const

export const tech = [
  "React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express.js", "MongoDB", "MySQL", "PostgreSQL", "Redis",
  "REST APIs", "JWT Auth", "Tailwind CSS", "Framer Motion", "Razorpay", "Cloudinary", "Docker", "CI/CD", "Git & GitHub", "Postman",
] as const

export const stats = [
  { kicker: "Alyona Bags", value: 80, suffix: "+", label: "Units sold in the first month, with 23+ new customers including bulk buyers" },
  { kicker: "Alyona Bags", value: 80, suffix: "%", label: "Faster API responses \u2014 ~450 ms down to under 90 ms with Redis caching" },
  { kicker: "BagHaus B2B", value: 32, suffix: "+", label: "Bulk wholesale enquiries generated in the first 6 weeks" },
  { kicker: "Alyona Bags", value: 100, label: "Lighthouse Performance and SEO score on desktop, with page load under 1.2 s" },
] as const

export const services = [
  {
    icon: "monitor",
    title: "Frontend Development",
    body: "Component-driven React and Next.js interfaces with client-side routing, API integration and responsive layouts \u2014 tuned for Lighthouse performance and smooth Framer Motion interactions.",
    chips: ["React", "Next.js", "TypeScript", "JavaScript ES6+", "Tailwind CSS", "Bootstrap", "Framer Motion", "HTML5"],
  },
  {
    icon: "code",
    title: "Backend Development",
    body: "REST APIs on Node.js and Express with JWT authentication, rate limiting, Helmet hardening and Redis caching \u2014 built to be fast, secure and predictable.",
    chips: ["Node.js", "Express.js", "REST APIs", "JWT", "Redis", "Helmet", "Rate limiting"],
  },
  {
    icon: "database",
    title: "Database Design",
    body: "Schema design, validation and queries shaped around how the product is actually used \u2014 on MongoDB, MySQL or PostgreSQL, with Redis caching on the hot paths.",
    chips: ["MongoDB", "MySQL", "PostgreSQL", "Redis"],
  },
  {
    icon: "rocket",
    title: "Deployment & Integrations",
    body: "Getting it live and keeping it live \u2014 plus the third-party pieces real businesses need: payments, transactional email, media hosting and customer messaging.",
    chips: ["Docker", "CI/CD", "Vercel", "Render", "Cloudinary", "Razorpay", "Brevo", "WhatsApp workflows", "Postman", "Git"],
  },
] as const

export const skillGroups = [
  {
    title: "Programming Languages",
    body: "Languages used across client and server-side projects.",
    skills: ["JavaScript", "TypeScript"],
  },
  {
    title: "Frontend Development",
    body: "Responsive interfaces and interactive web experiences.",
    skills: ["React.js", "Next.js", "HTML5", "Tailwind CSS", "Bootstrap", "Framer Motion"],
  },
  {
    title: "Backend Development",
    body: "Server-side applications, APIs, authentication and integrations.",
    skills: ["Node.js", "Express.js", "REST API", "JWT", "Redis", "Helmet", "Rate limiting"],
  },
  {
    title: "Databases",
    body: "Relational, document and in-memory data stores.",
    skills: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    title: "Development Tools",
    body: "Tools and services used to build, test and deploy projects.",
    skills: ["Git", "GitHub", "Postman", "Docker", "CI/CD", "Vercel", "Render", "Cloudinary", "Razorpay", "Brevo"],
  },
] as const

export const process = [
  { n: "01", title: "Understand", body: "Start with the business, not the stack. What does this product need to do, who uses it, and what counts as success?" },
  { n: "02", title: "Architect", body: "Data model, API surface and component structure decided up front — so features can be added later without rewrites." },
  { n: "03", title: "Build", body: "Backend endpoints and React interfaces built in parallel, in reusable pieces, with responsive behaviour baked in from the first commit." },
  { n: "04", title: "Integrate", body: "Payments with server-side price checks, email, media uploads, authentication and messaging workflows wired in and verified against real scenarios." },
  { n: "05", title: "Test", body: "Endpoints exercised in Postman and covered by automated tests for orders, payments and security \u2014 flows walked end to end before anything ships." },
  { n: "06", title: "Deploy", body: "Shipped to Vercel or Render with environment configuration, a live database and a client who can run it themselves." },
] as const

export const experience = [
  {
    when: "MAR \u2014 JUN 2026",
    place: "Delhi, India",
    role: "Full Stack Developer \u00b7 Freelance",
    title: "Alyona Bags \u2014 E-commerce & Wholesale",
    liveUrl: "https://alyonabags.com",
    body: "Delivered the storefront and seven-section admin dashboard, owning API design, payment and authentication flows, performance work and production QA. The launch brought 80+ units sold and 23+ new customers in its first month; Redis tuning cut API response times from ~450 ms to under 90 ms, and desktop Performance and SEO scored 100/100.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "Redis", "Razorpay", "Tailwind CSS"],
  },
  {
    when: "JUN \u2014 AUG 2026",
    place: "Delhi, India",
    role: "Full Stack Developer \u00b7 Freelance",
    title: "BagHaus B2B \u2014 Bags Wholesale",
    liveUrl: "https://baghaus.in",
    body: "Built and deployed the wholesale catalogue, lead-capture flows and five-section admin panel, securing APIs and tracking enquiries through four stages. The platform generated 32+ bulk enquiries in its first six weeks, with about 45% arriving via WhatsApp.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS", "Framer Motion"],
  },
] as const

export const certifications = [
  { title: "PRDV401: Introduction to JavaScript I", issuer: "Saylor University", src: "/assets/certificate-saylor-prdv401.jpg" },
  { title: "PRDV402: Introduction to JavaScript II", issuer: "Saylor University", src: "/assets/certificate-saylor-prdv402.jpg" },
  { title: "How to Become a Web Developer", issuer: "IBM SkillsBuild", src: "/assets/certificate-ibm-web-developer.jpg" },
  { title: "Web Developer", issuer: "NASSCOM · Skill India Digital Hub", src: "/assets/certificate-web-developer-skill-india.jpg" },
  { title: "Data Resilience in MongoDB Self-Managed Deployments", issuer: "MongoDB", src: "/assets/certificate-mongodb-data-resilience.jpg" },
  { title: "Front-End Software Engineering Job Simulation", issuer: "Skyscanner · Forage", src: "/assets/certificate-skyscanner-frontend-simulation.jpg" },
] as const

type AdditionalProject = {
  n: string
  title: string
  body: string
  technologies: string[]
  liveUrl?: string
  githubUrl: string
}

export const moreProjects: AdditionalProject[] = [
  { n: "01", title: "FoodApp Next.js", body: "A full-stack food ordering application built with Next.js and TypeScript, using PostgreSQL and Prisma for typed data access.", technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"], githubUrl: "https://github.com/alexroyzz/FoodApp-Next.js" },
  { n: "02", title: "TaskFlow Daily Task Manager", body: "A daily task manager with task creation, completion filters, progress statistics and automatic carry-forward or cleanup using MySQL and scheduled jobs.", technologies: ["MySQL", "Scheduled jobs"], githubUrl: "https://github.com/alexroyzz/TaskFlow-Daily-Task-Manager" },
  { n: "03", title: "MidNightCafe", body: "A responsive React cafe website with smooth navigation, menu, gallery and contact sections.", technologies: ["React"], githubUrl: "https://github.com/alexroyzz/MidNightCafe" },
  { n: "04", title: "Weather App", body: "A React weather application for searching locations and displaying real-time weather data through API integration.", technologies: ["React", "Weather API"], githubUrl: "https://github.com/alexroyzz/Weather-app" },
  { n: "05", title: "Blog Website", body: "A responsive HTML, CSS and JavaScript blog with trending posts, recent articles, category filters and search.", technologies: ["HTML", "CSS", "JavaScript"], liveUrl: "https://alexroyzz.github.io/blog-website/", githubUrl: "https://github.com/alexroyzz/blog-website" },
]
