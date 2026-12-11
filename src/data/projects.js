export const projects = [
  {
    title: "Project Sight — AI Vision Companion",
    category: "AI & Systems",
    description:
      "An assistive vision companion for real-time scene understanding, OCR document and transit reading, allergen screening, and spatial memory on CPU-only hardware.",
    tech: ["Python", "FastAPI", "YOLOv8", "Gemini VLM", "React Native"],
    highlights: [
      "Built a Dynamic Task Orchestrator isolating 5 CPU pipelines with 25.2 ms average latency and 0.06 ms mode switching.",
      "Combined YOLOv8n, ByteTrack, and pinhole depth estimation with on-demand Gemini Vision-Language queries.",
      "Implemented safety-guarded document, public transport, and shopping pipelines with directional spoken TTS feedback.",
    ],
  },
  {
    title: "SentinelAI — Incident Response Platform",
    category: "AI & Systems",
    description:
      "An autonomous SRE and cloud observability platform that detects microservice anomalies via ML, correlates full-stack telemetry, and investigates root causes with multi-agent AI.",
    tech: ["Next.js", "Python", "FastAPI", "LangGraph", "Prometheus", "OpenTelemetry"],
    highlights: [
      "Instrumented an observability triad (Prometheus metrics, Loki logs, OpenTelemetry traces) across FastAPI microservices and PostgreSQL.",
      "Paired Isolation Forest and Z-score anomaly detection with graph-based alert correlation and a LangGraph multi-agent RCA engine.",
      "Built a live Command Center with 6 failure-injection scenarios and human-in-the-loop verified remediation.",
    ],
  },
  {
    title: "Automated Task & SLA Escalation System",
    category: "Automation",
    description:
      "An automated recurring task lifecycle and SLA escalation system built with Google Sheets and Google Apps Script to track daily and periodic operations with zero-duplicate scheduling.",
    tech: ["Google Apps Script", "Google Sheets", "JavaScript", "SLA Automation"],
    highlights: [
      "Automated daily, 7-day, 15-day, and 30-day recurring task cycles using deterministic Cycle IDs to prevent duplicates.",
      "Implemented same-day manager email alerts and next-day leadership escalations with timestamped anti-spam guards.",
      "Designed a single-place employee completion flow and manager acknowledgment dashboard verified across 8 test cases.",
    ],
  },
  {
    title: "AI Resume Builder",
    category: "Full Stack",
    description:
      "A resume builder that helps users create stronger resumes with AI-assisted writing, ATS feedback, and export-ready output.",
    tech: ["Next.js", "MongoDB", "Prisma", "Gemini API"],
    highlights: [
      "Generated resume sections with AI prompts tailored to role and experience.",
      "Added ATS-style scoring to help users improve keyword coverage and structure.",
      "Built export flow for polished, shareable resume PDFs.",
    ],
    live: "https://resume-builder-with-ai-assistance.vercel.app/",
    github: "https://github.com/sai-charan-g/Resume-builder-with-ai-assistance",
    image: "/projects/reume-builder.png",
  },
  {
    title: "Task Management App",
    category: "Full Stack",
    description:
      "A focused task planner for day-to-day productivity with filtering, due dates, and persistent task state.",
    tech: ["React", "CSS", "Bootstrap"],
    highlights: [
      "Created a fast task flow for adding, editing, and organizing work in one screen.",
      "Used filters and due-date states to help users prioritize what matters next.",
      "Stored data locally so progress stays available between sessions.",
    ],
    live: "https://react-task-management-system-gamma.vercel.app/",
    github: "https://github.com/sai-charan-g/React-Task-Management-System",
    image: "/projects/task-management.png",
  },
  {
    title: "Breast Cancer Classification from Ultrasound Images Using ResNet50",
    category: "AI & Systems",
    description:
      "A medical imaging project focused on classifying breast cancer ultrasound scans with a ResNet50-based deep learning pipeline.",
    tech: ["Python", "Jupyter Notebook", "ResNet50", "Deep Learning"],
    highlights: [
      "Used transfer learning with ResNet50 to improve feature extraction from ultrasound images.",
      "Built a notebook-driven workflow for preprocessing, training, and evaluating predictions.",
      "Explored classification performance for a healthcare-focused computer vision use case.",
    ],
    github: "https://github.com/sai-charan-g/Breast-Cancer-Classification-from-Ultrasound-Images-Using-ResNet50-",
  },
  {
    title: "MediLink",
    category: "Full Stack",
    description:
      "A group healthcare appointment booking platform for browsing doctors, booking appointments, and managing healthcare interactions through a clean web interface.",
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    highlights: [
      "Contributed to a team-built healthcare platform for doctor discovery and appointment booking.",
      "Worked on full-stack features using React.js, Node.js, Express.js, and MongoDB.",
      "Helped build authentication and healthcare-related user workflows in a collaborative project setup.",
    ],
    live: "",
    github: "https://github.com/sai-charan-g/Software-EngineeringOnline-Appointment-Booking-App-Medilink--Project",
    image: "/projects/medilink.png",
  },
  {
    title: "Deep Learning for Medical Image Processing",
    category: "AI & Systems",
    description:
      "A collection of deep learning experiments for medical image processing, covering model training, analysis, and dataset-driven evaluation.",
    tech: ["Python", "Deep Learning", "Medical Imaging", "Jupyter Notebook"],
    highlights: [
      "Worked on medical imaging tasks using deep learning workflows and notebook-based experimentation.",
      "Compared model behavior across image-processing and classification scenarios.",
      "Focused on practical dataset handling, training iteration, and result interpretation.",
    ],
    github: "https://github.com/sai-charan-g/deep-learning-for-medical-image-processing",
  },
];
