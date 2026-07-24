export interface Project {
  slug: string;
  name: string;
  imageSrc: string;
  techStack: string[];
  description: string;
  liveUrl?: string;
  githubUrl?: string;
  challenges?: string[];
  futureImprovements?: string[];
}

export const projects: Project[] = [
  {
    slug: "elevora",
    name: "Elevora",
    imageSrc: "/elevora.png",
    techStack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Vercel",
    ],
    description:
      "Elevora is a modern recruitment platform built to streamline the job search and hiring process for both applicants and employers. It features searchable job listings with category filtering, candidate dashboards, and secure user management powered by Better Auth. To optimize recruitment workflows, the platform includes an AI content generator that helps recruiters instantly draft tailored job descriptions, alongside an interactive AI chatbot accessible to all users for real-time guidance and support.",
    liveUrl: "https://elevora-client.vercel.app/",
    githubUrl: "https://github.com/chifat2003/Elevora-client",
    challenges: [
      "CORS & Environment Configuration: Encountered CORS restrictions during Vercel deployment where the client failed to fetch data from the Express backend initially. Resolved the issue by setting up and aligning environment variables (ENV) across client and server environments to allow cross-origin requests.",
    ],
    futureImprovements: [
      "Enhance AI-assisted candidate matching and recommendation algorithms.",
      "Implement real-time messaging between job seekers and recruiters.",
      "Integrate automated email notifications for job application updates.",
    ],
  },
  {
    slug: "bookmytable",
    name: "BookMyTable",
    imageSrc: "/bookmytable.png",
    techStack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Vercel",
    ],
    description:
      "BookMyTable is a modern restaurant reservation platform that connects diners with local dining establishments. It features smart discovery filters by cuisine and location, real-time table availability checking, instant booking confirmations, verified diner reviews, and secure user management powered by Better Auth.",
    liveUrl: "https://book-my-table-client.vercel.app/",
    githubUrl: "https://github.com/chifat2003/BookMyTable-client",
    challenges: [
      "TypeScript Strictness across Async Operations: Experienced strict type-checking issues while handling dynamic API responses and database schema types between the Express server and Next.js frontend, requiring custom interface definitions to guarantee end-to-end type safety.",
      "Dynamic State Syncing: Ensuring real-time availability states updated instantly across components without triggering unnecessary re-renders or layout shifts on fast user filter changes.",
    ],
    futureImprovements: [
      "Integrate an interactive map (Mapbox / Google Maps) to explore nearby restaurants visually.",
      "Implement automated SMS and email reminders for upcoming table reservations.",
      "Add a dedicated portal for restaurant owners to configure seating layouts and manage time-slot availability dynamically.",
    ],
  },
  {
    slug: "legalease",
    name: "LegalEase",
    imageSrc: "/legalease.png",
    techStack: [
      "Next.js",
      "React.js",
      "Stripe",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Vercel",
    ],
    description:
      "A full-stack web application featuring user authentication, interactive dashboard management, dynamic data filtering, and responsive design. Built with private routing to secure user-specific operations, real-time data updates, and persistent storage via MongoDB.",
    liveUrl: "https://assignment-10-client-drab.vercel.app/",
    githubUrl: "https://github.com/chifat2003/legalease-client",
    challenges: [
      "Vercel Build & Deployment Pipeline: Encountered production build failures during Vercel deployment due to strict environment variable requirements and route-handling misconfigurations. Solved it by auditing build logs, adjusting environment variables (ENV), and updating production build scripts.",
      "Authentication & Protected Routing: Managing secure session states across dynamic routes and preventing unauthorized access to protected endpoints without UI layout shifts or breaking state persistence.",
    ],
    futureImprovements: [
      "Upgrade build configuration and continuous deployment (CI/CD) pipelines to prevent build-time failures.",
      "Add advanced search, pagination, and multi-field sorting on the client dashboard.",
      "Implement dark/light mode customization and animated UI transitions using Framer Motion.",
    ],
  },
  {
    slug: "drivefleet",
    name: "DriveFleet",
    imageSrc: "/drivefleet.png",
    techStack: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT Auth",
      "Vercel",
    ],
    description:
      "DriveFleet is a full-stack car rental platform that allows users to explore, compare, and book vehicles across different categories (SUVs, luxury, sedans, supercars). It features interactive car search and filtering, real-time booking availability, a personal booking dashboard, user-driven vehicle additions, and secure JWT authentication.",
    liveUrl: "https://drive-fleet-two.vercel.app/",
    githubUrl: "https://github.com/chifat2003/DriveFleet",
    challenges: [
      "Cross-Origin Requests (CORS) & Production Environment: Encountered backend request failures during Vercel client deployment because API origin headers weren't aligned with Express CORS settings. Solved it by updating cross-origin origin policies and syncing Vercel ENV variables across client and server deployments.",
      "Dynamic Availability State & Session Management: Managing JWT auth state persistence alongside real-time updates to car booking availability across pages without causing state desynchronization or unnecessary client re-renders.",
    ],
    futureImprovements: [
      "Integrate an interactive map (Mapbox / Google Maps API) for location-based car pickup points.",
      "Add payment gateway integration (Stripe / SSLCommerz) for online rental deposits and reservations.",
      "Implement an admin analytics dashboard to track rental revenue, active fleet status, and customer reviews.",
    ],
  },
  {
    slug: "at-the-table-ne",
    name: "At The Table Ne",
    imageSrc: "/atthetable.png",
    techStack: ["Shopify Liquid", "HTML5", "CSS3", "JavaScript"],
    description:
      "Custom-built Shopify storefront designed to elevate brand presentation and user experience. Features tailored Liquid sections, fully responsive mobile layouts, optimized navigation, and lightweight JavaScript interactions to drive conversion and improve customer engagement.",
    liveUrl: "https://atthetablene.com/",
    challenges: [
      "Custom Liquid & Schema Customization: Developing highly flexible, modular Liquid sections with custom settings schemas so the client could easily customize content and banners from the Shopify Theme Editor without touching code.",
      "Performance & Asset Optimization: Maintaining fast page load speeds across high-resolution product images by serving responsive image sets (srcset), deferring non-critical JavaScript, and minimizing layout shifts (CLS).",
    ],
  },
];
