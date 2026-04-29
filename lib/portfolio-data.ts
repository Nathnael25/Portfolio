export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type ProjectItem = {
  title: string;
  period: string;
  context: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export const profile = {
  name: "Nathnael Solomon Kebede",
  title: "Full Stack Developer",
  location: "Addis Ababa, Ethiopia",
  email: "nathaniel.kebede32@gmail.com",
  phone: "+251-905-986-890",
  image: "/nathnael-profile.jpg",
  intro:
    "I build product-focused web platforms with modern frontend systems, dependable backend services, and practical integrations for payments, operations, and data workflows.",
  focusAreas: [
    "Next.js product interfaces",
    "FastAPI and PostgreSQL backends",
    "Payroll, marketplace, and booking systems",
    "Payments, integrations, and role-based workflows",
  ],
  education: {
    degree: "Electrical and Computer Engineering",
    school: "Addis Ababa University (AAiT)",
    period: "Sep 2018 - Jun 2023",
    details:
      "Relevant coursework includes digital logic design, computer architecture, communication systems, operating systems, microprocessor systems, and digital signal processing.",
  },
};

export const experience: ExperienceItem[] = [
  {
    company: "TeamPay",
    role: "Full Stack Developer",
    period: "Aug 2025 - Apr 2026",
    location: "Remote (UK)",
    summary:
      "Building a payroll workflow platform for UK hospitality operators with a Next.js frontend and FastAPI/PostgreSQL backend.",
    highlights: [
      "Built the core payroll workflow product for hospitality teams handling shifts, tips, tronc, and employee payments.",
      "Implemented HMRC submission pipelines and operational flows that support end-to-end payroll runs.",
      "Integrated Xero and Rotaready to reconcile accounting records and pull rota and shift data automatically.",
      "Delivered role-based workflows for managers, employees, and admins, plus an AI assistant for payslip and tax support.",
    ],
    stack: ["Next.js", "Tailwind CSS", "FastAPI", "PostgreSQL", "Xero", "Rotaready"],
  },
  {
    company: "StringBay Music Marketplace",
    role: "Full Stack Developer",
    period: "May 2025 - Nov 2025",
    location: "Upwork Contract, Addis Ababa, Ethiopia",
    summary:
      "Architected and delivered a marketplace for buying and selling musical instruments in Ethiopia.",
    highlights: [
      "Built the marketplace experience on Next.js and FastAPI with PostgreSQL, deployed through Vercel and Railway.",
      "Implemented email/password login, Google OAuth, JWT session management, and role-based access control.",
      "Added real-time buyer-seller chat with WebSockets for live negotiation.",
      "Integrated Chapa and SantimPay with webhook verification and transaction reconciliation.",
      "Shipped seller operations tooling and admin analytics for inventory, sales, user activity, and platform health.",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "WebSockets", "Chapa", "SantimPay"],
  },
  {
    company: "DataAnnotation",
    role: "Software Engineer (AI Optimization)",
    period: "Jan 2024 - Jul 2025",
    location: "USA (Remote)",
    summary:
      "Produced programming tasks, evaluated model outputs, and improved prompt clarity for code-heavy workflows.",
    highlights: [
      "Authored and solved programming challenges in Python and JavaScript or TypeScript with step-by-step technical explanations.",
      "Reviewed AI-generated code for correctness, performance, readability, and security, then supplied corrected versions with tests.",
      "Refined prompts and specifications to reduce ambiguity and improve hidden-test pass rates.",
    ],
    stack: ["Python", "JavaScript", "TypeScript", "Prompt design", "Testing"],
  },
  {
    company: "CNET Technologies",
    role: "Frontend Engineer",
    period: "Oct 2023 - Jan 2024",
    location: "Addis Ababa, Ethiopia",
    summary:
      "Built consumer booking flows inside a multi-vertical ERP product used across hospitality and events.",
    highlights: [
      "Delivered booking experiences for hotels, cinema, bus, events, spa, and stadium services serving more than 10,000 users.",
      "Implemented real-time availability, dynamic pricing, and instant ticketing flows.",
      "Integrated Telebirr and ET Switch payments across OTP, QR, and USSD channels.",
      "Added Amharic and English localization, PWA support, and a reusable design system for consistent UX.",
    ],
    stack: ["ERP", "Payments", "PWA", "i18n", "Telebirr", "ET Switch"],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "Smart Electric Meter Design and Implementation",
    period: "Sep 2022 - Jun 2023",
    context: "Graduation Thesis - Addis Ababa University (AAiT)",
    summary:
      "Designed an IoT-based smart metering system that automates outlet-level electricity monitoring and billing for rental properties.",
    highlights: [
      "Led a three-person team from system design through implementation and validation.",
      "Built the hardware stack with Arduino Mega 2560, ACS-712 sensors, RTC3231, and ESP8266 connectivity.",
      "Streamed live consumption data to a cloud API over MQTT for remote tracking.",
      "Developed the supporting software stack: React dashboard, .NET API, PostgreSQL database, and Xamarin mobile app.",
    ],
    stack: ["Arduino Mega", "ESP8266", "MQTT", "React", ".NET", "PostgreSQL", "Xamarin"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "C++"],
  },
  {
    category: "Frameworks",
    items: ["ReactJS", "Next.js", "FastAPI", "Node.js"],
  },
  {
    category: "Tools and DevOps",
    items: ["Git", "Vercel", "Railway", "Render", "Alembic", "Rotaready"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "NoSQL", "MongoDB"],
  },
  {
    category: "Payments and Integrations",
    items: ["Chapa", "SantimPay", "Telebirr", "ET Switch", "Xero"],
  },
  {
    category: "Hardware and IoT",
    items: ["Arduino Mega", "ESP8266", "ACS-712", "RTC3231"],
  },
];

export const stats = [
  { label: "Products shipped", value: "4+" },
  { label: "Core domains", value: "Payroll, Marketplace, Booking" },
  { label: "Delivery style", value: "Full stack from product to deployment" },
];