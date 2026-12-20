export const IDENTITY = {
  brand: 'CARLEELTECH',
  domain: 'https://carleeltech.com.ng',
  fullName: 'Khalilulah Olamilekan Jimoh',
  alias: 'CARLEEL',
  role: 'Founder & Lead Mechatronics Architect',
  location: 'Ikorodu, Lagos, Nigeria',
  education: 'BEng. Mechatronics Engineering, LASUSTECH',
  headshot: '/images/khalilulah-olamilekan-jimoh-headshot.jpg',
  email: 'jimohkhalilulaholamilekan@gmail.com',
  phoneDisplay: '+234 708 143 3528',
  whatsapp: 'https://wa.me/2347081433528',
  github: 'https://github.com/CARLEELTECH0',
  linkedin: 'https://ng.linkedin.com/in/carleeltech',
  x: 'https://x.com/Carleel_Ai',
  instagram: 'https://www.instagram.com/carleeltech/',
  tiktok: 'https://www.tiktok.com/@carleeltech',
  telegram: 'https://t.me/carleel_ai',
  discordHandle: 'carleel_ai',
  elevenLabsAgentId: 'agent_8801kdtf33y2fybasrew7fkbnbzt',
};

export const SOCIAL_PROFILES = [
  { label: 'GitHub', handle: 'CARLEELTECH0', url: 'https://github.com/CARLEELTECH0' },
  { label: 'LinkedIn', handle: 'in/carleeltech', url: 'https://ng.linkedin.com/in/carleeltech' },
  { label: 'X', handle: '@Carleel_Ai', url: 'https://x.com/Carleel_Ai' },
  { label: 'Instagram', handle: '@carleeltech', url: 'https://www.instagram.com/carleeltech/' },
  { label: 'TikTok', handle: '@carleeltech', url: 'https://www.tiktok.com/@carleeltech' },
  { label: 'Telegram', handle: '@carleel_ai', url: 'https://t.me/carleel_ai' },
];

export const FARMOS_CASE = {
  title: 'CARLEELTECH FarmOS',
  stage: 'Pre-Seed / Stealth',
  repo: 'https://github.com/CARLEELTECH0/carleeltech-farmos',
  image: '/images/farmos-showcase.jpg',
  imageAlt:
    'CARLEELTECH FarmOS mobile PWA dashboard showing live catfish pond oxygen, chicken house air quality, crop moisture, and solar battery telemetry',
  summary:
    'An offline-resilient wireless spatial operations PWA for mixed farms. Built to monitor critical biological and power parameters in real time over 4G gateway links, trigger automated pumps and aerators, and run interactive fault-simulation drills without hardware downtime.',
  sectors: [
    { name: 'Catfish Pond', detail: 'Dissolved oxygen telemetry & aerator control' },
    { name: 'Chicken House', detail: 'NH₃ air cleanliness & automated fan rules' },
    { name: 'Field Crops', detail: 'Soil moisture tracking & drip valve dispatch' },
    { name: 'Solar & Battery', detail: 'Charge reserve, solar wattage & fault alerts' },
  ],
};

export const PROJECT_CATEGORIES = ['All', 'Robotics & IoT', 'AI & Agents', 'Web & Data'];

export const FEATURED_PROJECTS = [
  {
    id: 'archrover',
    title: 'ArchRover',
    category: 'Robotics & IoT',
    year: '2026 · Stealth',
    desc: 'Autonomous field robotics and subterranean exploration rover engineered for archaeological survey and hazardous-environment reconnaissance. Combines multi-sensor navigation, edge computer vision, and wireless operator telemetry; core firmware and CAD remain proprietary.',
    stack: 'Autonomous Field Robotics, Edge Vision, Multi-Sensor Telemetry, Proprietary',
    image: '/images/archrover-chassis.jpg',
    imageAlt: 'ArchRover custom red articulated four-wheel robotics chassis',
    repo: 'https://github.com/CARLEELTECH0/archrover',
    repoLabel: 'Overview',
  },
  {
    id: 'poultry-ai',
    title: 'Poultry Health Edge AI Monitor',
    category: 'Robotics & IoT',
    year: '2026',
    desc: 'Offline Raspberry Pi 4B + TensorFlow Lite 1D-CNN acoustic and environmental monitor. Analyses MFCC audio alongside temperature, humidity, and NH₃ gas levels to detect unhealthy flocks and trigger danger-streak SMS alerts.',
    stack: 'Raspberry Pi 4B, TensorFlow Lite, Python, MFCC, NH₃ Sensors',
    image: '/images/poultry-edge-ai.jpg',
    imageAlt:
      'Poultry Monitor offline IoT dashboard displaying temperature, humidity, NH₃ ppm, 91.0% unhealthy AI prediction confidence, and critical alert streak',
    repo: 'https://github.com/CARLEELTECH0/poultry-iot',
  },
];

export const PROJECTS = [
  {
    id: 'tankbot',
    title: 'Tankbot 2025 (Raspberry Pi 4B)',
    category: 'Robotics & IoT',
    year: '2025',
    desc: 'Autonomous tracked mobile rover ported from STM32 to Raspberry Pi 4B. Combines OpenCV live video streaming, dual ultrasonic collision avoidance, PWM motor control, and a low-latency WebSocket mobile touch controller.',
    stack: 'Raspberry Pi 4B, Python, OpenCV, WebSockets, PWM',
    repo: 'https://github.com/CARLEELTECH0/tankbot-2025-raspberrypi',
  },
  {
    id: 'payback-ai',
    title: 'PayBack AI',
    category: 'AI & Agents',
    year: '2026',
    desc: 'Autonomous chargeback defense and customer retention copilot engineered for the PayPal AI Hackathon 2026.',
    stack: 'JavaScript · React · AI Workflows · Netlify',
    live: 'https://payback-ai-copilot.netlify.app',
    repo: 'https://github.com/CARLEELTECH0/payback-ai',
  },
  {
    id: 'scout-falkordb',
    title: 'Scout on FalkorDB',
    category: 'AI & Agents',
    year: '2026',
    desc: 'Autonomous enterprise knowledge and security graph investigator powered by FalkorDB for WeMakeDevs & FalkorDB Graph Hacks 2026.',
    stack: 'Python · FalkorDB · Graph Agents',
    repo: 'https://github.com/CARLEELTECH0/scout-falkordb',
  },
  {
    id: 'medine',
    title: 'MEDINE Recovery Leverage Engine',
    category: 'Web & Data',
    year: '2026',
    desc: 'Shock-decomposition, peer-matched benchmarking, and constrained health-resource allocation engine for 10Alytics Global Hackathon 2026 (SDG 3/12; #8 public vote, 217k pts).',
    stack: 'HTML · Analytics · Vercel',
    live: 'https://medine-10alytics-health.vercel.app',
    repo: 'https://github.com/CARLEELTECH0/10alytics-health',
  },
  {
    id: 'esp32-breaker-cad',
    title: 'ESP32 Smart Breaker & FreeCAD/KiCad MCP Suite',
    category: 'Robotics & IoT',
    year: '2026',
    desc: 'Software-defined ESP32 + PZEM-004T AC power distribution panel with hazard trip logic, paired with Python MCP tooling for parametric FreeCAD 3D enclosures and KiCad PCB pipelines.',
    stack: 'ESP32 · C++ · FreeRTOS · PZEM-004T · Python MCP · KiCad · FreeCAD',
    repo: 'https://github.com/CARLEELTECH0/CARLEELTECH0',
  },
  {
    id: 'regledger',
    title: 'RegLedger for Jira',
    category: 'Web & Data',
    year: '2026',
    desc: 'TypeScript regulatory and compliance ledger integration built to keep engineering workflows auditable inside Jira.',
    stack: 'TypeScript · Jira Integration',
    repo: 'https://github.com/CARLEELTECH0/regledger-for-jira',
  },
];

export const ARCHITECTURE_LAYERS = [
  {
    id: 'brain',
    shortLabel: 'H3YBrain + Graphify',
    title: 'Dual-Brain Cognitive Engine',
    runtime: 'Python · AST + Obsidian',
    summary:
      'Separates deterministic code/hardware truth from persistent episodic memory so robots and agents stay grounded across sessions.',
    specs: [
      'Graphify AST topology eliminates hallucinations on pins, wiring, and kinematics.',
      'H3YBrain maintains relationship-aware episodic memory and learned skills.',
      'High-level natural language planning runs strictly above the real-time spine.',
    ],
  },
  {
    id: 'spine',
    shortLabel: 'J-Runner',
    title: 'J-Runner 1 kHz Real-Time Spine',
    runtime: 'Bare-Metal C++ · 1,000 Hz',
    summary:
      'Deterministic embedded control loop isolating safety reflexes and motor timing from Python cognitive latency.',
    specs: [
      'Fixed-rate 1,000 Hz motor PWM, PID, and encoder feedback loop.',
      'Hardware-level obstacle avoidance and current-spike protection reflexes.',
      'Clean-room architecture derived from first-principles control math.',
    ],
  },
  {
    id: 'chal',
    shortLabel: 'C-HAL',
    title: 'Category-Agnostic Kinematics Layer',
    runtime: 'C++ HAL · Multi-Chassis',
    summary:
      'Hardware abstraction built to run the same OS across wheeled, legged, articulated, and vision-tracked machines.',
    specs: [
      'Differential wheeled and holonomic mecanum drive models.',
      'Serial manipulator arms with closed-form analytical inverse kinematics.',
      'Quadruped/biped cycloid gaits and pan-tilt vision gimbals.',
    ],
  },
  {
    id: 'jspp',
    shortLabel: 'JSPP',
    title: 'Cryptographic Provenance & Right-to-Repair',
    runtime: 'Signed Tokens · Edge Security',
    summary:
      'Verifies authentic hardware modules against unsafe counterfeits while preserving full owner repair freedom.',
    specs: [
      'Detects mismatched or compromised clip-board replacement modules.',
      'Supports owner-authorized repair overrides using self-signed local tokens.',
      'Avoids vendor lock-in while keeping physical robotics fleets safe.',
    ],
  },
];

export const DOMAINS = [
  {
    title: 'Embedded Robotics & IoT',
    desc: 'Custom firmware, sensor fusion, wireless telemetry, and closed-loop actuation from breadboard prototypes to field-ready enclosures.',
    tools: 'ESP32 / ESP32-S3, ESP-IDF v5, FreeRTOS, Raspberry Pi 4B, PZEM-004T, C++',
  },
  {
    title: 'PCB Design & Parametric 3D CAD',
    desc: 'Multi-layer KiCad circuit boards and Python-driven FreeCAD mechanical assemblies, snap-fit housings, and gear mechanisms.',
    tools: 'KiCad EDA, FreeCAD 1.0, OpenSCAD, STEP / STL, Python CAD Generators',
  },
  {
    title: 'Autonomous AI & MCP Tooling',
    desc: 'Agentic workflows, graph-backed investigators, voice interfaces, and Model Context Protocol servers linking LLMs directly to hardware and CAD.',
    tools: 'Python, MCP Servers, FalkorDB, TensorFlow Lite, OpenCV, ElevenLabs',
  },
  {
    title: 'Full-Stack Web & Fintech Systems',
    desc: 'Production web apps, offline-first PWAs, payment/dispute workflows, and analytics dashboards shipped on modern edge infrastructure.',
    tools: 'React 19, Next.js 16, TypeScript, Node.js, PostgreSQL, Redis, Vite',
  },
];

export const ECOSYSTEM_TABS = [
  {
    id: 'embedded',
    label: 'Embedded & IoT',
    items: [
      { name: 'ESP32 Smart Home & Digital Breaker', tech: 'ESP32 · PZEM-004T · MCP Server', status: '95%' },
      { name: 'ArchRover Autonomous Field Rover', tech: 'Multi-MCU Robotics · Edge Vision · Proprietary', status: 'Stealth' },
      { name: 'SignalBridge Speech-to-Sign Firmware', tech: 'ESP32-C3 · WebSockets · LittleFS', status: '90%' },
      { name: 'Poultry Health Edge AI Monitor', tech: 'Raspberry Pi 4B · TFLite 1D-CNN', status: '95%' },
      { name: 'ColdRoom Guardian Pharmacy Monitor', tech: 'ESP32 · DHT11 · Telegram SSL', status: '100%' },
      { name: '4-Wheel Obstacle Avoidance Robot', tech: 'Arduino · HC-SR04 · L298N', status: '100%' },
      { name: 'Ultrasonic & Proximity Metal Detector', tech: 'Arduino C++ · Inductive Sensor', status: '100%' },
      { name: 'Automatic Street Light System', tech: 'Arduino Uno · LDR · Divider', status: '100%' },
    ],
  },
  {
    id: 'cad',
    label: 'PCB & 3D CAD',
    items: [
      { name: 'ESP32-D0WD 4-Layer Reference PCB', tech: 'KiCad EDA · 50Ω RF · USB-C', status: '100%' },
      { name: 'FreeCAD & KiCad MCP Engineering Suite', tech: 'Python · MCP · KiCad CLI', status: '95%' },
      { name: 'ELLA AI Wearable Health Enclosure', tech: 'FreeCAD 1.0 · STEP / STL', status: '90%' },
      { name: 'IoT Livestock Ear Tag Enclosure', tech: 'FreeCAD · OpenSCAD · Waterproof', status: '100%' },
      { name: 'Raspberry Pi 4 Snap-Fit Case', tech: 'FreeCAD · Python Scripting', status: '100%' },
      { name: 'SensorNode SignalBridge Enclosure', tech: 'FreeCAD · Sliding Rear Panel', status: '100%' },
      { name: 'Precision Involute Reduction Gear', tech: 'FreeCAD · Math Modeling · STL', status: '100%' },
      { name: 'Learn Bridge Assist Chassis Assembly', tech: 'FreeCAD · Structural Backplate', status: '100%' },
    ],
  },
  {
    id: 'web',
    label: 'Web & Fintech',
    items: [
      { name: 'ResolveNG Consumer Dispute Platform', tech: 'Next.js · Express · PostgreSQL', status: '95%' },
      { name: 'AutoPay Nigeria Recurring Payments API', tech: 'Next.js 16 · Redis · BullMQ', status: '90%' },
      { name: 'BizLift AI Transformation Assessment', tech: 'Vite · TypeScript · Gemini API', status: '100%' },
      { name: 'Aura AI Real Estate Platform', tech: 'Vite · React · Conversational AI', status: '85%' },
      { name: 'CARLEELTECH Web Command Center', tech: 'React 19 · Vite · ElevenLabs', status: 'Live' },
      { name: 'Goshen World Arena Solar Portal', tech: 'HTML5 · CSS3 · Netlify Edge', status: '90%' },
      { name: 'OpenBridge Spatial Accessibility Core', tech: 'Binary Motion Protocol · ESP32-S3', status: '75%' },
      { name: 'Speed Reaction Reflex Web Game', tech: 'Node.js · Canvas · Web Audio', status: '100%' },
    ],
  },
  {
    id: 'agents',
    label: 'AI Agents & Media',
    items: [
      { name: 'Hermes Autonomous Agent Platform', tech: 'Python · Node.js · React Ink', status: '95%' },
      { name: 'Tech Events Telegram Bot (@carleeltechy_bot)', tech: 'Python · BS4 · Systemd Timer', status: '100%' },
      { name: 'Jarvis CV Holographic HUD', tech: 'Python · OpenCV · MediaPipe', status: '80%' },
      { name: 'NeuroTech Dropzone Automation', tech: 'n8n · GPT-4o · Telegram/Discord', status: '90%' },
      { name: 'Autoharness Self-Learning Skill Engine', tech: 'Python · Trajectory Distillation', status: '90%' },
      { name: 'Portable AI Skills Framework', tech: 'Bash · Git Sync · JSON Schemas', status: '100%' },
      { name: 'How On Earth Documentary Pipeline', tech: 'Python · Keyframes · FFmpeg', status: '80%' },
      { name: '1080p Automated Video Render Suite', tech: 'Python · FFmpeg Orchestration', status: '100%' },
    ],
  },
];
