export const portfolioContent = {
  profile: {
    name: "S. Aromal",
    role: "Software Developer & Co-Founder at Syncify Edutech Solutions",
    tagline: "Architecting Distributed Systems, Microservices, AI Agents & Developer Tools",
    summary:
      "Building multi-tenant campus platforms, autonomous developer workflows, and low-latency backend services engineered for production scale.",
    location: "Kerala, India",
    timezone: "UTC+05:30",
    website: "https://aromal.syncify.in",
    avatar: "/assets/images/mypic.jpg",
    resumePdf: "/assets/documents/certificates/My Resume-1.pdf",
  },

  personalDetails: {
    fullName: "S. Aromal",
    headline: "Software Developer & Co-Founder · Syncify Edutech Solutions",
    bio: "Passionate systems builder and technologist based in Kerala, India. Co-Founder at Syncify Edutech Solutions focused on distributed system design, microservices, AI agents, developer tooling, and embedded IoT.",
    baseLocations: "Kollam & Trivandrum, Kerala, India",
    languages: [
      { name: "English", level: "Full Professional Proficiency" },
      { name: "Malayalam", level: "Full Professional Proficiency" },
    ],
    skillsMatrix: [
      {
        group: "Languages & Core",
        items: ["Python", "TypeScript", "JavaScript", "Go", "Java", "C / C++", "SQL"],
      },
      {
        group: "Systems & Backend",
        items: ["FastAPI", "Node.js", "Django", "Redis", "MongoDB", "Docker", "Microservices", "MCP"],
      },
      {
        group: "AI & Computer Vision",
        items: ["AI Agents", "RAG / VectorDB", "OpenCV", "TrOCR", "Deep Learning"],
      },
      {
        group: "Hardware & Cloud",
        items: ["ESP32", "Raspberry Pi", "Arduino", "Oracle Cloud OCI", "GCP", "Linux / POSIX", "PC Assembly"],
      },
    ],
    earlyProjects: [
      "IoT Switch & Alarm",
      "Smoke & Gas Detector",
      "IoT Home Automation System",
      "Machine Learning using Raspberry Pi",
      "Portable WiFi Jammer Diagnostics",
      "Emergence of Neuromorphic Computing (Seminar)",
    ],
    interests: [
      "Photography",
      "Videography",
      "Graphic Designing",
      "Video Gaming",
      "Sci-Fi Movies",
      "Editing",
    ],
    highSchool: {
      period: "2017 — 2019",
      degree: "High School (Class X)",
      institution: "St Ann's Central School, Ayur",
      score: "9.47 / 10 CGPA",
    },
  },

  contact: {
    email: "saromalkrishna11534@gmail.com",
    phone: "+91 7025747815",
    location: "Kerala, India",
    github: "https://github.com/Aromal11534",
    linkedin: "https://linkedin.com/in/s-aromal",
    instagram: "https://instagram.com/techbee.exe",
    instagramHandle: "techbee.exe",
    syncify: "https://www.syncify.in",
  },

  metrics: [
    { label: "Years Building", value: "2+" },
    { label: "Projects Shipped", value: "10+" },
    { label: "Certifications", value: "5+" },
    { label: "Active Venture", value: "1" },
  ],

  projects: [
    {
      id: "syncify",
      title: "Syncify Campus ERP",
      subtitle: "Multi-Tenant Institutional SaaS",
      year: "2024 — Present",
      category: "Enterprise SaaS",
      description:
        "An enterprise campus management platform unifying academic workflows, biometric attendance, and examinations. Powered by predictive AI analytics to track student skill acquisition and institutional outcomes.",
      stack: ["React", "Node.js", "Express", "MongoDB", "Redis", "RBAC"],
      highlights: [
        "−40% DB query latency (from 340ms down to 62ms under 1,500 concurrent connections)",
        "99.9% cluster uptime SLA",
        "100% RBAC enforcement across Admins, Faculty, Students, and Examination Officers",
      ],
      links: {
        live: "https://www.syncify.in",
        caseStudy: "/case-study",
      },
      assets: {
        logo: "/assets/logos/syncify transparent.png",
        previewImage: "/assets/images/syncify-erp.png",
      },
    },
    {
      id: "kiducode",
      title: "KiduCode AI Agent",
      subtitle: "Open-Source AI Developer CLI",
      year: "2024",
      category: "AI Tooling",
      description:
        "Open-source AI coding developer agent with Malayalam and Manglish prompt support. Code in English. Prompt in Manglish. Think in Malayalam.",
      stack: ["AI Agent", "CLI", "NLP", "Open Source"],
      links: {
        live: "https://www.kiducode.com",
      },
      assets: {
        logo: "/assets/logos/kiducode.png",
        previewImage: "/assets/images/kiducode-img.png",
      },
    },
    {
      id: "beehive",
      title: "Beehive Audio Engine",
      subtitle: "Python Streaming Service",
      year: "2023",
      category: "Backend",
      description:
        "A high-concurrency Discord audio bot and community streaming engine built with Python, low-latency audio buffering, and high-fidelity queue control.",
      stack: ["Python", "Discord API", "Audio Streaming"],
      links: {
        github: "https://github.com/Aromal11534/Beehive-Music",
      },
      assets: {
        logo: "/assets/logos/beehive.png",
        previewImage: "/assets/images/beehive.png",
      },
    },
    {
      id: "iot-alarm",
      title: "IoT Theft & Security Alarm",
      subtitle: "Embedded Hardware Unit",
      year: "2021",
      category: "Embedded IoT",
      description:
        "Hardware security unit with automated sensor telemetry, microcontroller interrupts, and instant mobile alerts.",
      stack: ["IoT", "Arduino", "Hardware"],
    },
    {
      id: "attendance",
      title: "Face Recognition Attendance",
      subtitle: "Computer Vision Pipeline",
      year: "2023",
      category: "Computer Vision",
      description:
        "Real-time computer vision attendance validation system using OpenCV and deep face embeddings.",
      stack: ["OpenCV", "Python", "AI/ML"],
    },
  ],

  githubProjects: [
    // ── Public Repositories ──
    {
      name: "RAG-Gateway",
      visibility: "Public" as const,
      category: "Systems & Microservices",
      year: "2026",
      description:
        "Federated VectorDB FastAPI gateway presenting up to six Oracle AI Database instances as one logical vector store with weighted consistent hashing, fan-out search, and hybrid lexical reranking.",
      stack: ["Python", "FastAPI", "Oracle AI DB", "Docker"],
      url: "https://github.com/Aromal11534/RAG-Gateway",
    },
    {
      name: "Voice-Agent-frappe-CRM",
      visibility: "Public" as const,
      category: "AI Agents & ML",
      year: "2026",
      description:
        "AI voice agent handling inbound and outbound phone calls in Malayalam and English, conducting sales conversations and syncing structured leads directly into Frappe CRM.",
      stack: ["Python", "JavaScript", "Docker", "Frappe CRM"],
      url: "https://github.com/Aromal11534/Voice-Agent-frappe-CRM",
    },
    {
      name: "ssh-servers-manager",
      visibility: "Public" as const,
      category: "Developer Tools",
      year: "2026",
      description:
        "Lightweight Alpine Node.js Docker microservice implementing Model Context Protocol (MCP) over SSE and REST API with SSH connection pooling and .ppk/.pem key support for AI coding agents.",
      stack: ["TypeScript", "MCP", "Docker", "SSH"],
      url: "https://github.com/Aromal11534/ssh-servers-manager",
    },
    {
      name: "UPI-Screenshot-OCR-Microservice",
      visibility: "Public" as const,
      category: "Systems & Microservices",
      year: "2026",
      description:
        "Containerized OCR pipeline microservice powered by Tesseract OCR to extract structured payment fields from UPI transaction screenshots.",
      stack: ["Python", "Tesseract OCR", "Docker"],
      url: "https://github.com/Aromal11534/UPI-Screenshot-OCR-Microservice",
    },
    {
      name: "Beehive-Music",
      visibility: "Public" as const,
      category: "Systems & Microservices",
      year: "2026",
      description:
        "Production Discord music streaming platform combining a Python/TypeScript backend, Redis-backed search caching, Lavalink audio nodes, and a web control panel.",
      stack: ["TypeScript", "Python", "Redis", "Docker"],
      url: "https://github.com/Aromal11534/Beehive-Music",
    },
    {
      name: "Automated-Exam-Valuation-OCR",
      visibility: "Public" as const,
      category: "AI Agents & ML",
      year: "2026",
      description:
        "ExamEval AI platform grading handwritten answer sheets using Microsoft TrOCR optical character recognition and NLP semantic similarity.",
      stack: ["Python", "Django", "React", "TrOCR"],
      url: "https://github.com/Aromal11534/Automated-Exam-Valuation-OCR",
    },
    {
      name: "Lung-Disease-Multiclass-Complete",
      visibility: "Public" as const,
      category: "AI Agents & ML",
      year: "2026",
      description:
        "Full-stack multi-stage deep learning system for multiclass chest X-ray lung disease analysis and classification.",
      stack: ["Python", "C++", "CUDA", "Django", "React"],
      url: "https://github.com/Aromal11534/Lung-Disease-Multiclass-Complete",
    },
    {
      name: "bus-gps-project",
      visibility: "Public" as const,
      category: "IoT & Embedded",
      year: "2026",
      description:
        "Real-time Smart Bus Tracking system uniting an IoT GPS hardware transmitter, backend ingestion API, and live map frontend.",
      stack: ["TypeScript", "Python", "C++", "IoT"],
      url: "https://github.com/Aromal11534/bus-gps-project",
    },
    {
      name: "drone-weather-monitoring",
      visibility: "Public" as const,
      category: "IoT & Embedded",
      year: "2026",
      description:
        "AeroSense ESP32 atmospheric gas and weather monitoring platform delivering real-time environmental telemetry and safety alerts.",
      stack: ["ESP32", "C++", "Python", "JavaScript"],
      url: "https://github.com/Aromal11534/drone-weather-monitoring",
    },
    {
      name: "Kiducode",
      visibility: "Public" as const,
      category: "AI Agents & ML",
      year: "2026",
      description:
        "Open-source AI coding agent tailored for Malayalam and Manglish developer workflows.",
      stack: ["TypeScript", "Astro", "Docker"],
      url: "https://github.com/Aromal11534/Kiducode",
    },
    {
      name: "kiducode-website",
      visibility: "Public" as const,
      category: "Developer Tools",
      year: "2026",
      description:
        "Official product website and documentation surface for the KiduCode AI coding agent.",
      stack: ["Astro", "TypeScript", "CSS"],
      url: "https://github.com/Aromal11534/kiducode-website",
    },
    {
      name: "syncify-cli",
      visibility: "Public" as const,
      category: "Developer Tools",
      year: "2025",
      description:
        "Fast terminal-based AI coding agent engineered in Go for shell and codebase workflows.",
      stack: ["Go", "Shell", "CLI"],
      url: "https://github.com/Aromal11534/syncify-cli",
    },
    {
      name: "haar-cascade-face-detection-model",
      visibility: "Public" as const,
      category: "AI Agents & ML",
      year: "2025",
      description:
        "Real-time computer vision face recognizer built with OpenCV Haar cascade classifiers.",
      stack: ["Python", "OpenCV"],
      url: "https://github.com/Aromal11534/haar-cascade-face-detection-model",
    },
    {
      name: "lavalink-node",
      visibility: "Public" as const,
      category: "Systems & Microservices",
      year: "2026",
      description:
        "Automated shell deployment scripts for self-hosted Lavalink audio streaming nodes.",
      stack: ["Shell", "Audio Infra"],
      url: "https://github.com/Aromal11534/lavalink-node",
    },

    // ── Private Repositories (Basic Details Only) ──
    {
      name: "SyncifyAMSv1",
      visibility: "Private" as const,
      category: "Web & EdTech",
      year: "2026",
      description: "Core Syncify Academic Management & institutional ERP platform.",
      stack: ["JavaScript", "Python"],
    },
    {
      name: "SyncifyLearn",
      visibility: "Private" as const,
      category: "Web & EdTech",
      year: "2026",
      description: "SaaS Learning Management System for Syncify Edutech Solutions.",
      stack: ["Python", "Django", "JavaScript"],
    },
    {
      name: "connect.syncify.in",
      visibility: "Private" as const,
      category: "Web & EdTech",
      year: "2026",
      description: "Syncify institutional connectivity portal and web application.",
      stack: ["TypeScript", "Next.js"],
    },
    {
      name: "syncify-payments",
      visibility: "Private" as const,
      category: "Systems & Microservices",
      year: "2026",
      description: "Payment gateway and SaaS billing service for Syncify products.",
      stack: ["TypeScript", "Next.js", "Docker"],
    },
    {
      name: "Kiducode-Cloud-Console",
      visibility: "Private" as const,
      category: "Developer Tools",
      year: "2026",
      description: "Cloud control plane API and web console for KiduCode.",
      stack: ["Python", "FastAPI", "Next.js", "Docker"],
    },
    {
      name: "hikvision-cctv-localnetwork-skill",
      visibility: "Private" as const,
      category: "Developer Tools",
      year: "2026",
      description: "Local-network CCTV management skill and PowerShell automation toolkit.",
      stack: ["PowerShell", "Batchfile"],
    },
  ],

  capabilities: [
    {
      id: "01",
      title: "AI & Machine Learning Systems",
      description:
        "Developing practical AI systems, agentic workflow architectures, OpenCV vision pipelines, and intelligent predictive algorithms.",
      tags: ["OpenCV", "AI Agents", "Python", "Predictive Models"],
    },
    {
      id: "02",
      title: "IoT & Embedded Engineering",
      description:
        "Architecting edge IoT solutions using Raspberry Pi, ESP32, and Arduino with automated telemetry, sensor networks, and custom firmware.",
      tags: ["Raspberry Pi", "ESP32", "MicroPython", "Hardware Prototyping"],
    },
    {
      id: "03",
      title: "Full-Stack Software Development",
      description:
        "Engineering scalable modern web platforms, institutional software, relational databases, and high-performance serverless endpoints.",
      tags: ["Astro", "Tailwind CSS", "Node.js", "SQL / Cloud DBs"],
    },
    {
      id: "04",
      title: "Cloud Infrastructure & Systems",
      description:
        "Deploying and managing production workloads on Oracle Cloud (OCI) and Google Cloud (GCP) with security, domain orchestration, and networking.",
      tags: ["Oracle Cloud OCI", "GCP", "Linux / POSIX", "PC Assembly"],
    },
  ],

  experience: [
    {
      period: "Dec 2024 — Present",
      role: "Software Developer & Co-Founder",
      organization: "Syncify Edutech Solutions",
      status: "Active",
      description:
        "Co-founded an EdTech company engineering student-centric intelligence platforms and modern campus ERP architecture. Directing technical roadmap, database schemas, and AI evaluation modules.",
      tags: ["Platform Architecture", "Founder Strategy", "AI Integration"],
    },
    {
      period: "2023 — Present",
      role: "Student CTO",
      organization: "IEDC College Wing (Innovation & Entrepreneurship)",
      status: "College Wing",
      description:
        "Spearheading institutional engineering initiatives, hosting student hackathons, and conducting hands-on masterclasses in emerging technologies.",
      tags: ["Ethical Hacking Workshops", "3D Printing Lab", "AI Character Lab"],
    },
  ],

  education: [
    {
      period: "2021 — 2025",
      degree: "Bachelor of Technology (Computer Science & Engineering)",
      institution: "Valia Koonambaikulathamma College of Engineering & Technology",
      description:
        "Core coursework in neuromorphic computing, embedded systems, network security, and institutional ERP platform engineering.",
      projects: ["Face Recognition Attendance", "WiFi Jammer Diagnostics"],
    },
    {
      period: "2019 — 2021",
      degree: "Higher Secondary (Class XII)",
      institution: "Vivekananda Higher Secondary School, Poredom",
      description:
        "Graduated with 9.8/10 CGPA in Science & Mathematics. Early builder of IoT theft alarms and patient health telemetry systems.",
      projects: ["IoT Theft Alarm System", "Health Telemetry"],
    },
  ],

  certificates: [
    {
      title: "Ethical Hacking",
      issuer: "Ragam'23 — NIT Calicut",
      file: "/assets/documents/certificates/Ethical hacking.pdf",
      tag: "Security",
    },
    {
      title: "The Joy of Computing using Python",
      issuer: "NPTEL MOOC (IIT)",
      file: "/assets/documents/certificates/The Joy of Computing using Python(1).jpg",
      tag: "Python / CS",
    },
    {
      title: "IEDC Summit 2023",
      issuer: "Kerala Startup Mission (KSUM)",
      file: "/assets/documents/certificates/iedc certificate.pdf",
      tag: "Leadership",
    },
    {
      title: "Industrial Visit",
      issuer: "Pacelab Kochi",
      file: "/assets/documents/certificates/pacelab iv.pdf",
      tag: "Systems",
    },
    {
      title: "CodeNexus Python Workshop",
      issuer: "VKCET Department of CSE",
      file: "/assets/documents/certificates/python workshop.pdf",
      tag: "Workshop",
    },
    {
      title: "Official Curriculum Vitae",
      issuer: "S. Aromal — Verified Resume",
      file: "/assets/documents/certificates/My Resume-1.pdf",
      tag: "Resume",
    },
  ],

  caseStudy: {
    title: "Syncify ERP — Scalable Campus Intelligence & Multi-Tenant Platform",
    subtitle:
      "Architecting a high-concurrency educational enterprise platform from ground zero — reducing database latency by 40%, unifying attendance and academics, and achieving 99.9% uptime.",
    entity: "Syncify Edutech Solutions",
    role: "Founder & Lead Architect",
    stack: "React, Node, Express, MongoDB, Redis",
    impact: "40% Faster Query Times",
    benchmarks: [
      { value: "−40%", label: "DB query latency" },
      { value: "99.9%", label: "Cluster uptime SLA" },
      { value: "1,000s", label: "Daily concurrent users" },
      { value: "100%", label: "RBAC compliant" },
    ],
    quote:
      "Educational institutions do not fail due to lack of features — they fail because the underlying state machines and queries lock under simultaneous real-time bursts.",
    pillars: [
      {
        title: "Multi-Tenant Isolation",
        description:
          "Scoped schema indexes and isolated tenant keys guaranteeing zero data leakage across departmental entities.",
      },
      {
        title: "Redis In-Memory Tier",
        description:
          "Caching high-frequency schedule reads and session tokens, absorbing 65% of repetitive read operations.",
      },
      {
        title: "Granular RBAC Engine",
        description:
          "Cryptographically validated JWT claims with permission bitmasks evaluated in sub-millisecond middleware.",
      },
    ],
    decisions: [
      "Restructured MongoDB schemas to use denormalized reference summaries and placed Redis caching layers in front of read-heavy routes, reducing latency from 340ms to 62ms under 1,500 concurrent connections.",
      "Automated PDF Report Generation: Offloaded resource-intensive grade-card rendering to background worker threads.",
      "Real-Time Notifications: WebSocket channels notify students instantly of scheduled exam changes and announcements.",
      "Audit Logging: Every modification to student records is immutably logged with timestamp, user ID, and IP address for institutional compliance.",
    ],
    outcomes:
      "Syncify ERP demonstrated that campus software can be modern and fast without sacrificing enterprise security, serving as the foundational core for AI-driven predictive attendance tracking and automated academic risk detection.",
  },

  blogArticles: [
    {
      title: "Architecting Multi-Tenant Real-Time Systems: Lessons from Syncify ERP",
      tag: "Architecture",
      date: "Aug 2024",
      readTime: "6 min read",
      summary:
        "How we structured database tenant boundaries, low-latency Redis caching layers, and role-based policies for collegiate campus workloads.",
      body: [
        "In college environments, user activity is fundamentally bursty. Academic systems experience 90% of their daily load in 15-minute bursts: 9:00 AM attendance marking, 1:00 PM grade releases, and the final 30 minutes of semester exam registration.",
        "Tenancy options evaluated: (1) Separate Database per Tenant, (2) Separate Schema per Tenant, (3) Shared Database with Tenant Scoping enforced deterministically in ODM/ORM middleware hooks via cryptographically signed tenant context.",
        "Implementing an in-memory Redis cache with invalidation triggers tied to faculty schedule updates dropped database read IOPS by over 65%, lowered average response latency from 340ms to 42ms, and kept server CPU stable under 25% during peak rush.",
      ],
    },
    {
      title: "Deploying Low-Power ESP32 Telemetry Nodes with MQTT and AWS IoT Core",
      tag: "Embedded IoT",
      date: "May 2024",
      readTime: "5 min read",
      summary:
        "Designing resilient microclimate monitoring nodes that handle intermittent cellular links and sleep cycling without packet loss.",
    },
    {
      title: "Building Autonomous Workflows with n8n and Self-Hosted LLM APIs",
      tag: "AI & Automation",
      date: "Mar 2024",
      readTime: "8 min read",
      summary:
        "Connecting enterprise webhook events with local language models to orchestrate automated triage and knowledge base updates.",
    },
    {
      title: "Real-Time 3D in the Browser: WebGL Hardware Visualization",
      tag: "Graphics & UI",
      date: "Jan 2024",
      readTime: "4 min read",
      summary:
        "Using procedural Three.js geometry, physically-based materials, and deterministic lighting for responsive technical interfaces.",
    },
    {
      title: "Teaching Code to 500+ Students: The Pedagogy of Interactive Problem Solving",
      tag: "Education",
      date: "Nov 2023",
      readTime: "5 min read",
      summary:
        "What I learned founding KiduCode and leading campus bootcamps: why immediate visual feedback transforms beginner programmers.",
    },
    {
      title: "Microservices vs Monolith for Fast-Moving Startups: A Pragmatic View",
      tag: "Engineering",
      date: "Sep 2023",
      readTime: "7 min read",
      summary:
        "Why starting with clean modular boundaries in a single deployable repository beats premature distributed orchestration every single time.",
    },
  ],

  otherPublicAssets: {
    images: [
      "/assets/images/coat-dress.png",
      "/assets/images/logo.png",
      "/assets/images/lung-disease.png",
      "/assets/images/mypic.jpg",
      "/assets/images/beehive.png",
      "/assets/images/kiducode-img.png",
      "/assets/images/syncify-erp.png",
    ],
    logos: [
      "/assets/logos/beehive.png",
      "/assets/logos/kiducode.png",
      "/assets/logos/syncify transparent.png",
    ],
    videos: ["/assets/videos/bgvideo.mp4"],
    favicon: "/sa-favicon.svg",
  },
} as const;
