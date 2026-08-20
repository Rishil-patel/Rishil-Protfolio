import ProjectFinAi from "../assets/images/Project-Fin-Ai.png";
import image1 from "../assets/images/Fin-Ai-0.jpeg";
import image2 from "../assets/images/Fin-Ai-1.jpeg";
import image3 from "../assets/images/Fin-Ai-2.jpeg";
import image4 from "../assets/images/Fin-Ai-3.jpeg";

export const caseStudiesData = [
  {
    id: "fin-ai",
    title: "Fin-AI: Investment & Financial Analytics Platform",
    subtitle: "Real-time AI-powered financial intelligence & budget optimization suite",
    category: "Full-Stack MERN Application",
    timeline: "3 Months (Q1 2026)",
    role: "Lead Full-Stack Developer",
    liveUrl: "https://fin-ai-adviser.vercel.app",
    githubUrl: "https://github.com/Rishil-patel/AI-based-Financial-Adviser-Project",
    initialLikes: 142,
    featured: true,
    coverLandscape: ProjectFinAi,
    heroTagline: "Engineered for high-frequency financial tracking with sub-second calculations.",
    overview: `Fin-AI is a simple financial dashboard that helps businesses track their money in one place. It shows revenue, expenses, and profit clearly, so users can make better financial decisions without digging through spreadsheets.FOR <DEMO LOGIN Gmail:- Demo@gmail.com & password :- Demo@123 />  
    IMPORTANT-NOTE :- THIS PROJECT ARE EXTENDED ADD MORE FEATURES RELATE TO AI PREDICTIONS 
    `,
    problem: `Many small businesses track their income and expenses using spreadsheets or separate tools. This makes it hard to see the full financial picture, leads to mistakes, and makes it difficult to notice overspending until it's too late.`,
    solution: `Fin-AI brings everything into one easy-to-use dashboard. Built with React, Node.js, and MongoDB, it shows revenue, expenses, and profit in real time, with simple charts that break down spending by category and track budget usage — making it easy to stay on top of finances.`,
    keyFeatures: [
      {
        title: "Real-Time Expense Tracking",
        description: "Track income, expenses, and profit in real time with instant updates as transactions are added."
      },
      {
        title: "Simple Budgeting Tools",
        description: "Set monthly budgets and get automatic alerts when you’re close to exceeding them."
      },
      {
        title: "Easy-to-Understand Reports",
        description: "Visual charts and graphs that clearly show where your money is going — no confusion."
      },
      {
        title: "One-Click Export",
        description: "Export your financial data to PDF — perfect for tax time or sharing with your accountant."
      }
    ],
    techStack: [
      { name: "React 19", category: "Frontend", level: "Primary UI Framework" },
      { name: "React-Material-UI", category: "Frontend", level: "Styling & Responsive Layout" },
      { name: "Node.js & Express", category: "Backend", level: "REST API Microservice" },
      { name: "POSTgreSQL", category: "Database", level: "Document Storage & Aggregations" },
      { name: "Chart.js", category: "Visualization", level: "Data Charting" },
      { name: "WebSockets / Socket.IO", category: "Real-Time", level: "Streaming Data Feeds" },
      { name: "JWT Auth", category: "Security", level: "OAuth2 & Session Security" }
    ],
    demoGallery: [
      {
        url: image1,
        caption: "Main Home - Over view about web-site"
      },
      {
        url: image2,
        caption: "Login and sign-up page "
      },
      {
        url: image3,
        caption: "Main-Dashboard Show overall cash flow and revenu and NET Profit according to Data"
      },
      {
        url: image4,
        caption: "Interactive Cash Flow & Category Expense Analysis"
      },

    ]
  },
  {
    id: "pulse-analytics",
    underDevelopment: true,
    title: "Pulse: Real-Time Event Analytics & Monitoring",
    subtitle: "High-throughput telemetry & server performance monitoring system",
    category: "Real-Time Systems & MERN",
    timeline: "2 Months (Q2 2024)",
    role: "Full-Stack Developer",
    liveUrl: "https://pulse-analytics-demo.example.com",
    githubUrl: "https://github.com/rishil/pulse-analytics",
    initialLikes: 98,
    featured: true,
    coverLandscape: image2,
    heroTagline: "Processing 10,000+ events per second with sub-millisecond query performance.",
    overview: `Pulse is a developer-centric event monitoring platform designed to aggregate system health, log streams, and server response times in real-time. Built to provide instant visibility into API performance bottlenecks and server outages.`,
    problem: `DevOps teams spend excessive time navigating bulky logging platforms that suffer from high latency and complex query syntax during critical system incidents.`,
    solution: `Pulse implements a low-overhead Node.js ingestion engine paired with MongoDB time-series collections and a ultra-responsive React dashboard featuring customizable widget layouts.`,
    keyFeatures: [
      {
        title: "Sub-Second Log Streaming",
        description: "WebSocket connection pipeline that pushes system alerts to thousands of connected clients instantly."
      },
      {
        title: "Customizable Metric Dashboards",
        description: "Drag-and-drop widget layout with threshold indicators for CPU utilization, RAM usage, and HTTP status codes."
      },
      {
        title: "Automated Incident Alerts",
        description: "Webhook integrations supporting Discord, Slack, and SMS notification triggers."
      }
    ],
    techStack: [
      { name: "React.js", category: "Frontend", level: "UI Engine" },
      { name: "Express.js", category: "Backend", level: "Ingestion Engine" },
      { name: "MongoDB Time-Series", category: "Database", level: "Log Storage" },
      { name: "Socket.IO", category: "Real-Time", level: "Streaming" },
      { name: "Tailwind CSS", category: "Frontend", level: "Styling" }
    ],
    metrics: [
      { label: "Events / Sec", value: "10,000+" },
      { label: "Query Time", value: "14ms" },
      { label: "Log Compression", value: "65%" },
      { label: "Accuracy", value: "100%" }
    ],
    demoGallery: [
      {
        url: image2,
        caption: "Live Telemetry Dashboard - System Load & Request Volume"
      },
      {
        url: image3,
        caption: "API Latency Heatmap & Microservice Health Checks"
      },
      {
        url: image4,
        caption: "Incident Alert Manager & Webhook Configuration"
      },
      {
        url: image1,
        caption: "Historical Log Inspector with RegEx Filter Queries"
      }
    ]
  },
];
