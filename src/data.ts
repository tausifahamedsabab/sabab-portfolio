export type ProjectGalleryImage = {
  src: string;
  alt: string;
  caption?: string;
  kind?: "desktop" | "mobile";
};

export type TechStackGroup = {
  category: string;
  items: string[];
};

export type ArchitectureGroup = {
  title: string;
  items: string[];
};

export type ProjectChallenge = {
  challenge: string;
  solution: string;
};

export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  overview: string;
  objectives: string[];
  keyFeatures: string[];
  techStack: TechStackGroup[];
  architecture: ArchitectureGroup[];
  challenges: ProjectChallenge[];
  futureImprovements: string[];
  gallery: ProjectGalleryImage[];
  image: string;
  liveDemo: string;
  repoFrontend: string;
  repoBackend?: string;
  number: string;
};

export const projects: Project[] = [
  {
    slug: "salonbook",
    name: "SalonBook",
    eyebrow: "BOOK · MANAGE · PAY",
    description:
      "A full-stack salon appointment platform where customers can discover services, book appointments, and complete payments through a polished, role-aware experience.",
    overview:
      "SalonBook is a full-stack salon appointment booking platform built with a Next.js frontend and an Express/MongoDB backend. The application supports customer-facing service discovery and booking flows alongside an admin dashboard for managing services, appointments, customers, and payment records. It combines authentication, role-based access control, and Stripe payment verification to handle real appointment workflows end to end.",
    objectives: [
      "Make it easy for customers to browse salon services and request appointments online.",
      "Provide administrators with tools to manage services, appointments, customers, and transactions.",
      "Support secure authentication and role-based access across customer and admin flows.",
      "Handle appointment payments reliably with Stripe Checkout and webhook-verified status updates.",
    ],
    keyFeatures: [
      "Public service browsing with search, category filtering, and price sorting.",
      "Customer authentication, appointment booking, booking status tracking, and profile management.",
      "Stripe Checkout payment flow for confirmed appointments with webhook-verified payment updates.",
      "Admin dashboard for service management, appointment confirmation/cancellation, customer management, and transaction records.",
      "Server-side role checks, blocked-user enforcement, and protected customer/admin routes.",
    ],
    techStack: [
      {
        category: "Frontend",
        items: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
      },
      {
        category: "Backend",
        items: ["Node.js", "Express.js", "REST API"],
      },
      {
        category: "Database",
        items: ["MongoDB", "Mongoose"],
      },
      {
        category: "Authentication & Payments",
        items: ["Better Auth", "JWT", "Google OAuth", "Stripe"],
      },
      {
        category: "Tools & Services",
        items: ["ImgBB", "Vercel"],
      },
    ],
    architecture: [
      {
        title: "Frontend Implementation",
        items: [
          "Built with Next.js App Router and TypeScript for structured, route-based frontend development.",
          "Uses responsive Tailwind CSS interfaces for public pages, customer flows, and admin dashboard screens.",
          "Separates customer and admin experiences while keeping shared UI patterns consistent.",
        ],
      },
      {
        title: "Backend Implementation",
        items: [
          "Express.js REST API handles services, appointments, payments, customers, and admin operations.",
          "Server-side middleware verifies authentication and enforces role-based access on protected endpoints.",
          "Stripe webhook handling verifies payment events before updating transaction and appointment payment state.",
        ],
      },
      {
        title: "Database & Authentication",
        items: [
          "MongoDB with Mongoose stores application data including services, appointments, and transactions.",
          "Better Auth manages session-based authentication with email/password and Google sign-in support.",
          "JWT verification and database-backed role/blocked-state checks protect sensitive API actions.",
        ],
      },
    ],
    challenges: [
      {
        challenge:
          "Keeping appointment and payment states consistent across customer actions, admin updates, and Stripe checkout.",
        solution:
          "The backend uses verified Stripe webhook events to update payment records and appointment payment status, avoiding manual client-side payment confirmation.",
      },
      {
        challenge:
          "Protecting admin and customer routes while supporting multiple authentication concerns.",
        solution:
          "Role and blocked-state checks are enforced on the server, with protected frontend routes and backend middleware guarding sensitive operations.",
      },
    ],
    futureImprovements: [
      "Add appointment reminders and calendar integrations.",
      "Expand service availability and staff scheduling options.",
      "Add automated end-to-end tests for booking and payment flows.",
    ],
    gallery: [
      {
        src: "/salonbookhomepage.png",
        alt: "SalonBook homepage showing the main landing experience",
        caption: "Homepage",
        kind: "desktop",
      },
      {
        src: "/salonbookbooking.png",
        alt: "SalonBook booking interface showing appointment scheduling flow",
        caption: "Booking flow",
        kind: "desktop",
      },
    ],
    image: "/salonbookhomepage.png",
    liveDemo: "https://salonbook-gamma.vercel.app/",
    repoFrontend: "https://github.com/tausifahamedsabab/salonbook",
    repoBackend: "https://github.com/tausifahamedsabab/salonbook-server",
    number: "01",
  },
  {
    slug: "studiospace",
    name: "StudioSpace",
    eyebrow: "DISCOVER · BOOK · HOST",
    description:
      "A peer-to-peer creative space marketplace where guests can discover studios and hosts can manage listings and bookings through role-aware dashboards.",
    overview:
      "StudioSpace is a full-stack marketplace for booking creative spaces by the hour. Built with Next.js, React, TypeScript, and an Express/MongoDB backend, it helps guests browse and filter studios, review detailed studio information, and submit booking requests. Hosts can manage listings through dedicated dashboard flows, while the platform handles authentication, availability-aware booking requests, and booking status tracking.",
    objectives: [
      "Help guests discover and compare creative spaces through searchable marketplace listings.",
      "Provide a clear booking flow with availability checks and booking status visibility.",
      "Give hosts tools to create, edit, and manage studio listings.",
      "Support secure account access for guest and host workflows.",
    ],
    keyFeatures: [
      "Studio marketplace with filtering by category, city, price, and rating.",
      "Studio detail pages with gallery, amenities, house rules, reviews, and booking calendar UI.",
      "Booking requests with availability checks, service fee calculation, and booking status states.",
      "Host dashboard for listing management, including creating, editing, and deleting studios.",
      "Guest dashboard for managing bookings with pending, confirmed, completed, and cancelled states.",
      "Email/password authentication and Google OAuth entry points when connected to the live API.",
    ],
    techStack: [
      {
        category: "Frontend",
        items: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "shadcn/ui",
          "Swiper",
          "Lucide React",
        ],
      },
      {
        category: "Backend",
        items: ["Node.js", "Express.js", "REST API"],
      },
      {
        category: "Database",
        items: ["MongoDB"],
      },
      {
        category: "Authentication & Services",
        items: ["JWT", "Google OAuth", "ImgBB"],
      },
    ],
    architecture: [
      {
        title: "Frontend Implementation",
        items: [
          "Uses Next.js App Router with React and TypeScript for marketplace, detail, auth, and dashboard routes.",
          "Combines Tailwind CSS and shadcn/Base UI primitives for a consistent, responsive interface.",
          "Includes booking and listing workflows with client-facing feedback, form handling, and route-based dashboards.",
        ],
      },
      {
        title: "Backend Implementation",
        items: [
          "Express.js API provides endpoints for authentication, studios, availability, reviews, and bookings.",
          "Server-side request handling supports listing management, booking creation, and booking cancellation flows.",
          "The frontend is structured to work against a live API through HTTP cookie-based session handling.",
        ],
      },
      {
        title: "Database & Authentication",
        items: [
          "MongoDB stores studio, booking, and related application data for marketplace operations.",
          "JWT-based authentication protects user-specific dashboard and booking actions.",
          "Google OAuth support is integrated for live-mode sign-in flows alongside email/password authentication.",
        ],
      },
    ],
    challenges: [
      {
        challenge:
          "Balancing guest booking flows and host listing management without making the interface feel fragmented.",
        solution:
          "The app separates guest and host dashboard routes while reusing consistent layout, form, and feedback patterns across the marketplace experience.",
      },
      {
        challenge:
          "Handling booking availability and status changes in a way that users can understand.",
        solution:
          "Availability checks and booking status states are surfaced in the booking flow and dashboards, making request outcomes and booking progress clearer.",
      },
    ],
    futureImprovements: [
      "Add real-time availability updates and messaging between hosts and guests.",
      "Expand review moderation and booking analytics.",
      "Add automated tests for booking conflicts and dashboard workflows.",
    ],
    gallery: [
      {
        src: "/studiospacehomepage.png",
        alt: "StudioSpace homepage showing the creative studio marketplace landing page",
        caption: "Homepage",
        kind: "desktop",
      },
      {
        src: "/studiospacebooking.png",
        alt: "StudioSpace booking interface showing studio reservation details",
        caption: "Booking flow",
        kind: "desktop",
      },
    ],
    image: "/studiospacehomepage.png",
    liveDemo: "https://studio-space-zeta.vercel.app/",
    repoFrontend: "https://github.com/tausifahamedsabab/studio-space",
    repoBackend: "https://github.com/tausifahamedsabab/studio-space-server",
    number: "02",
  },
  {
    slug: "bazar-dor",
    name: "Bazar-Dor",
    eyebrow: "TRACK · COMPARE · SHOP SMART",
    description:
      "A Bangla-language market price web app that helps users browse everyday products, compare prices, and track market changes in one place.",
    overview:
      "Bazar-Dor is a Bangla-language market price web application built with Next.js, React, TypeScript, and Tailwind CSS. It helps users explore everyday product categories, view current market prices from live API data, sort products by price, and identify price changes. The application also includes user authentication and profile management with Better Auth, creating a practical experience for everyday market browsing.",
    objectives: [
      "Make everyday market price information easier to browse in a Bangla-language interface.",
      "Help users compare products and spot price changes quickly.",
      "Provide account management for a more personalized user experience.",
      "Keep the interface responsive and simple for regular product browsing.",
    ],
    keyFeatures: [
      "Product category browsing for everyday market items.",
      "Live API data for product information and market prices.",
      "Price sorting by default order, lowest price, or highest price.",
      "Price change indicators for increasing or decreasing prices.",
      "User authentication and profile management with Better Auth.",
    ],
    techStack: [
      {
        category: "Frontend",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
      {
        category: "Backend & Data",
        items: ["REST API", "MongoDB"],
      },
      {
        category: "Authentication",
        items: ["Better Auth"],
      },
      {
        category: "UI Utilities",
        items: ["React Hot Toast", "Sonner"],
      },
    ],
    architecture: [
      {
        title: "Frontend Implementation",
        items: [
          "Built with Next.js, React, and TypeScript to create a structured, responsive product browsing interface.",
          "Uses Tailwind CSS for layout and styling, with UI feedback utilities for user-facing notifications.",
          "Presents market categories, product listings, and price sorting controls in a clear Bangla-language experience.",
        ],
      },
      {
        title: "Backend Implementation",
        items: [
          "Integrates external REST API data for product and market price information.",
          "Organizes product browsing around categories, sorting, and price-change presentation.",
          "Handles application flows that connect UI interactions with live market data.",
        ],
      },
      {
        title: "Database & Authentication",
        items: [
          "MongoDB is used in the project stack for data-related application needs.",
          "Better Auth provides user authentication and account/profile management flows.",
          "Authentication-related configuration supports user sign-up, sign-in, sign-out, and profile management.",
        ],
      },
    ],
    challenges: [
      {
        challenge:
          "Presenting live market price data in a way that is easy to scan and compare.",
        solution:
          "The interface uses category-based browsing, price sorting, and price change indicators to make market information clearer for users.",
      },
      {
        challenge:
          "Keeping the experience simple while supporting authentication and dynamic data.",
        solution:
          "The project combines a focused UI with Better Auth and REST API integration so users can browse market data without unnecessary complexity.",
      },
    ],
    futureImprovements: [
      "Add price history charts and market trend insights.",
      "Expand filtering and location-based market comparisons.",
      "Improve data freshness indicators and offline-friendly states.",
    ],
    gallery: [
      {
        src: "/bazardorhomepage.png",
        alt: "Bazar-Dor homepage showing Bangla-language market price listings",
        caption: "Homepage",
        kind: "desktop",
      },
    ],
    image: "/bazardorhomepage.png",
    liveDemo: "https://bazar-dor-dun-nine.vercel.app/",
    repoFrontend: "https://github.com/tausifahamedsabab/b14-a7-bazar-dor-project",
    number: "03",
  },
];

export const archivedProjects: Project[] = [
  {
    slug: "moviehub",
    name: "MovieHub",
    eyebrow: "DISCOVER · SAVE · EXPLORE",
    description:
      "A cinematic movie discovery experience for finding trending titles, exploring genres, and saving favorites.",
    overview:
      "MovieHub is a movie discovery web app built around a dark, cinematic interface. Visitors can browse trending and top-rated titles, search the catalog, explore genres, and keep a personal favorites list.",
    objectives: ["Help users discover movies through a clean browsing experience."],
    keyFeatures: ["Trending and top-rated browsing", "Search and genre exploration", "Favorites list"],
    techStack: [{ category: "Frontend", items: ["React", "TypeScript", "Vite", "TMDB API", "CSS"] }],
    architecture: [
      { title: "Frontend Implementation", items: ["React-based UI with routing and API integration."] },
      { title: "Backend Implementation", items: ["Uses TMDB API for movie data."] },
      { title: "Database & Authentication", items: ["Client-side favorites handling."] },
    ],
    challenges: [
      {
        challenge: "Managing API loading and error states across multiple routes.",
        solution: "Handled loading and error UI states around API requests and route navigation.",
      },
    ],
    futureImprovements: [
      "Add richer movie recommendations and filters.",
      "Improve automated tests and accessibility.",
      "Finish account-based syncing for favorites.",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=85",
        alt: "MovieHub project cover",
        caption: "Cover",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=85",
    liveDemo: "https://movie-app-six-hazel.vercel.app/",
    repoFrontend: "https://github.com/tausifahamedsabab/movie-app",
    number: "01",
  },
  {
    slug: "fitlog",
    name: "FitLog",
    eyebrow: "BUILD HEALTHIER HABITS",
    description:
      "A fitness logging interface for organizing workout activity and making progress easier to follow.",
    overview:
      "FitLog is a fitness-focused project built to make activity tracking feel approachable with a straightforward layout and reusable components.",
    objectives: ["Make workout logging simple and approachable."],
    keyFeatures: ["Workout logging interface", "Reusable UI components", "Responsive layout"],
    techStack: [{ category: "Frontend", items: ["Next.js", "JavaScript", "Tailwind CSS", "REST API"] }],
    architecture: [
      { title: "Frontend Implementation", items: ["Component-based Next.js interface."] },
      { title: "Backend Implementation", items: ["REST API integration for workout-related data."] },
      { title: "Database & Authentication", items: ["Project foundation for persistent user data."] },
    ],
    challenges: [
      {
        challenge: "Keeping component structure manageable while shaping the workout interface.",
        solution: "Used reusable components and a clear layout structure.",
      },
    ],
    futureImprovements: [
      "Add progress charts and workout history.",
      "Add user profiles and persistent data.",
      "Improve mobile interaction and empty states.",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",
        alt: "FitLog project cover",
        caption: "Cover",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",
    liveDemo: "https://b14-a6-fit-log-project-delta.vercel.app/workout",
    repoFrontend: "https://github.com/tausifahamedsabab/b14-a6-fit-log-project",
    number: "03",
  },
];
export type SkillGroup = {
  title: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Frontend Development",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "React Router",
      "Responsive UI Development",
    ],
  },
  {
    title: "Backend & Database",
    items: [
      "Node.js",
      "Express.js",
      "REST API Development",
      "API Integration",
      "MongoDB",
      "MongoDB Atlas",
      "Authentication & Authorization",
      "JWT",
      "HTTP-Only Cookies",
      "Better Auth",
    ],
  },
  {
    title: "Tools & Development Workflow",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Figma",
      "Vercel",
      "Netlify",
      "npm",
      "Debugging",
      "Environment Configuration",
      "Deployment & Production Troubleshooting",
    ],
  },
];
