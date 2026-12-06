const version = "NickShell [Version 0.0.0.2]";
const directory = "C:\\users\\guest";

const asciiArt =
  "███╗░░██╗██╗░█████╗░██╗░░██╗░█████╗░██╗░░░░░░█████╗░░██████╗  ██╗░░░░░░█████╗░███╗░░░███╗\n████╗░██║██║██╔══██╗██║░░██║██╔══██╗██║░░░░░██╔══██╗██╔════╝  ██║░░░░░██╔══██╗████╗░████║\n██╔██╗██║██║██║░░╚═╝███████║██║░░██║██║░░░░░███████║╚█████╗░  ██║░░░░░███████║██╔████╔██║\n██║╚████║██║██║░░██╗██╔══██║██║░░██║██║░░░░░██╔══██║░╚═══██╗  ██║░░░░░██╔══██║██║╚██╔╝██║\n██║░╚███║██║╚█████╔╝██║░░██║╚█████╔╝███████╗██║░░██║██████╔╝  ███████╗██║░░██║██║░╚═╝░██║\n╚═╝░░╚══╝╚═╝░╚════╝░╚═╝░░╚═╝░╚════╝░╚══════╝╚═╝░░╚═╝╚═════╝░  ╚══════╝╚═╝░░╚═╝╚═╝░░░░░╚═╝";

const intro =
  "Hi, I'm Nick Lam! Welcome to NickShell, my portfolio website. I graduated from Western University with an Honors in Computer Science (HBSc) and an Honors in Business Administration (HBA) from the Ivey Business School (September 2020 - April 2025), where I placed 1st in 3 case competitions, won 2 hackathons, and served as VP Projects at Founders Network and Project Director at WesternAI. I'm a Field Engineer and Pod Lead at Decagon, where I build and deploy enterprise AI agents. I'm always hacking away at some new side project or learning something new. If you want to see my resume, type 'resume'.\n\nType 'help' or 'h' to see what other commands are available. Have fun exploring this site!";
var prevCommands = [];
var commandPlace = -1;

const projects = {
  Nodes: {
    description:
      "Nodes is a platform automating professional networking — both sourcing and sending emails — now with 1,000+ users. The Chrome Extension performs recursive iframe scraping across 7 concurrent iframes, parallelizing LinkedIn page loads to process 100+ profiles in under 30 seconds. A prefix tree with incremental traversal provides O(1) company-to-email format matching independent of dataset size across 500+ companies, with longest-match resolution and early termination on invalid prefixes. The rate-limited email pipeline uses Gmail SMTP with connection pooling, 20-person batch processing, and retry logic with exponential backoff. The full-stack web app lets users track scraped results, save datasets to CSV, and send cold emails at scale.",
    stack: [
      "Next.js",
      "React",
      "Node.js",
      "Chrome Extension API",
      "Gmail SMTP",
    ],
    link: "https://www.thenodes.ca/",
  },
  Juno: {
    description:
      "Juno is an AI-powered personalized news assistant that I'm currently building. Users share what they care about using a natural language prompt — like 'track AI chips and Silicon Valley raises, avoid sports on weekdays' — and Juno searches trusted sources, filters reputable outlets, and delivers a concise briefing as a short daily phone call at their preferred time. Every call appears on a dashboard with audio playback and the list of sources used. Currently serving 25 pilot users.",
    stack: [
      "Next.js",
      "React",
      "Node.js",
      "OpenAI API",
      "Twilio",
      "Exa AI",
      "Inworld TTS",
      "Redis",
    ],
    link: "https://www.junoai.app/",
  },
  __init__: {
    description:
      "__init__() is a web app designed to simplify website creation by enabling users to generate and deploy websites through text or voice prompting. Users can prompt init to create HTML and CSS for any webpage, preview the design, and invite collaborators to work on the project in real-time. With two servers running WebSockets, one built with Node.js and Express for live collaboration, and the other with FastAPI and Python for prompt generation, init allows seamless interaction and quick deployment. The frontend, built with React, connects to a Firebase database and Github OAuth, providing real-time previews and one-click hosting.",
    stack: [
      "React",
      "Node.js",
      "Express",
      "FastAPI",
      "OpenAI API",
      "Socket.IO",
      "Firebase",
      "Github OAuth",
    ],
  },
  coTA: {
    description:
      "As a DeltaHacksX Winner, I developed an educational media platform, coTA, which converts lecture material documents into short-form TikTok-like content. I built a dual RESTful API and WebSocket backend using FastAPI to extract text from PowerPoint files and integrated Cohere's Retrieval Augmentation Generation (RAG) model to transform them into summaries. The system dynamically feeds data to the front-end through WebSockets, reducing content generation time from 2 minutes to 15 seconds.",
    stack: [
      "React",
      "FastAPI",
      "Python",
      "WebSocket",
      "Python-PPTX",
      "Cohere RAG Model",
    ],
    link: "https://devpost.com/software/cota",
  },
  Arcade_Dancer: {
    description:
      "Arcade Dancer brings back the nostalgic feel of the Wii era, combining it with modern technologies to create an interactive dance game. Users join a virtual room using the AgoraRTC platform for real-time video and audio streaming, where they can compete in dance sessions. The application implements pose detection using MediaPipe in Python to analyze dance moves on the server side. The frontend, built with React, displays video feeds of participants on a virtual dance floor, while the backend, possibly using Flask and Socket.IO, handles server communication and pose analysis. Users can control dance sessions, choose music, and manage audio/video settings.",
    stack: ["React", "AgoraRTC", "Python", "MediaPipe", "Flask", "Socket.IO"],
    link: "https://devpost.com/software/arcade-dance",
  },
  Room_Finder: {
    description:
      "I collaborated with a team of 5 as a director of the Projects team for the Western Founders Network Club. We built a full-stack web application to help students find available study rooms in their residences by floor. I helped design Arduino light sensors that communicate with RESTful back-end API and update the database in PostgreSQL with the current status of the room (if light is on, room is occupied, if off, room is free). Users can see availability per room of each floor, for each residence at UWO and the probability of the room being available in the next 24 hours.",
    stack: ["React", "MySQL", "Node.js", "C++", "Arduino"],
    link: "https://github.com/WFN-Projects/RoomFinder",
  },
  MedNow: {
    description:
      "I was able to win MapleHack's Best Health Hack award by developing a web conferencing platform using React and Socket.io. I utilized OpenAI’s ChatGPT API, and Agora.io to connect patients to doctors rendering video and audio in real time. Patients are placed in a waiting room (queue server) where they can communicate with ChatGPT about their symptoms while they wait. Doctors can log in and authenticate through Firebase OAuth, and see the list of patients in the queue. They meet with the first patient in the queue when they are ready to provide consultation and are placed in a private meeting room with the patient.",
    stack: ["React", "Node.js", "Firebase", "Socket.io", "Agora.io"],
    link: "https://devpost.com/software/mednow-puajqc",
  },
};

const experience = {
  "Decagon": {
    title: "Field Engineer, Pod Lead - Agent Deployment Engineering",
    company: "Decagon",
    location: "New York, NY",
    date: "2026 - Present",
    description: "Founding Field Engineer building and deploying enterprise AI agents, and leading a pod of field engineers through production deployments.",
    achievements: [
      "Primary technical authority for prospects and internal stakeholders. Led the technical POCs behind 5 new customer lands: $18.7M+ TCV ($7.6M+ net-new ACV)",
      "Lead a pod of 4 Field Engineers through 6 production agent deployments across healthcare, travel, retail, and financial services, and run the pod's deployment reviews",
      "Drove delivery of the native AWS Connect agent-to-agent voice integration that ~$35M in existing customer business and pipeline depended on",
      "Co-built Foundry, Decagon's internal demo-building platform, and its knowledge-scraping workflow, replacing an outsourced scraping vendor ($2.60 vs. ~$229 per scrape, ~$190K/year). Cut median demo build time from 3-4 hours to under 30 minutes, and led the infra migration to Cloud Run, Cloud SQL, and Terraform",
      "Built the Genesys Audio Connector for one of the world's largest banks: a Python WebSocket media adapter and simulation harness now carrying 36K+ calls. Productized as Decagon's standard Genesys integration, live at 2 customers",
      "Built a custom S3 reader and reusable AWS SigV4 signer for Decagon's Knowledge system (RAG), syncing a major insurance software provider's private help-center content for their proof of value",
      "Owned a leading digital identity platform's OAuth/OIDC authenticated-chat flow end to end, from prototype to production: the differentiator that won the $890K deal",
      "Built Decagon's first long-horizon agent for a large healthtech company, designing the stateful coordinator, operating procedures, and eval harness, and hill-climbed it from 65% to 97% pass rate"
    ]
  },
  "Gather_AI": {
    title: "Software Engineer II, Full-Stack",
    company: "Gather AI",
    location: "Pittsburgh, PA",
    date: "2024 - 2026",
    description: "Built data platforms, analytics dashboards, and review tooling for autonomous drone warehouse inventory operations.",
    achievements: [
      "Exception Review Platform: Led development of a data labeling platform as part of an outsourcing initiative to audit 1,000+ drone-flagged exceptions daily, freeing 60 hours/week of internal QA capacity",
      "Designed Cochran-formula statistical sampling with deterministic seeding and per-tenant fairness guarantees, minimizing review volume while maintaining 90% confidence coverage across all warehouse customers",
      "Built real-time collaborative exception tagging using Server-Sent Events and RxJS, enabling simultaneous multi-reviewer workflows with live state synchronization",
      "Multi-Tenant Dashboard: Designed and built a multi-tenant analytics dashboard that eliminated all manual metric compilation across facilities for the customer success team, serving inventory accuracy with period-over-period trend analysis",
      "Engineered a nightly metrics precomputation pipeline replacing on-the-fly SQL aggregations with cron-scheduled jobs, caching 12 metrics across 60 facilities (drone flight performance, ML barcode accuracy, and volumetric pallet estimation), serving queries across all facilities for up to 3 months of data in sub-second response times",
      "Built hierarchical multi-tenant authentication middleware with Auth0 JWTs, enforcing user-subset-of-organization tenant scoping with fail-secure defaults and Azure Application Insights audit logging"
    ]
  },
  "Nodes": {
    title: "Founder, CEO",
    company: "Nodes",
    location: "Toronto, ON",
    date: "2025 - 2026",
    description: "Founded Nodes (thenodes.ca), a platform that automates professional networking from sourcing emails to sending hundreds a day for over 1,000 users.",
    achievements: [
      "Developed a Chrome extension that scrapes and sources people matching a user's search filters",
      "Implemented a prefix trie to extract each profile's company from its bio by longest match, resolving multi-word names that dictionary lookups miss. Cut matching time ~99% on long bios (6.5 ms to 56 μs)"
    ]
  },
  "RBC_Amplify": {
    title: "Software Engineer Intern",
    company: "RBC Amplify",
    location: "Toronto, ON, Canada",
    date: "May 2024 - August 2024",
    description: "Worked on revamping RBC's Insurance Application Process using machine learning and microservices architecture.",
    achievements: [
      "Revamped Insurance Application Process using ML predictive modeling reducing client drop off by 10% and increasing straight-through processing by 40%",
      "Engineered multilayered Microservice API with orchestration layer using FastAPI and Docker containerization",
      "Developed comprehensive unit tests for reliability and scalability",
      "Project selected for provisional patent and implementation into the bank"
    ]
  },
  "Lobby_IQ": {
    title: "Software Engineer Intern",
    company: "Lobby IQ",
    location: "London, ON, Canada",
    date: "May 2024 - Present",
    description: "Created ETL pipelines and web-scraping solutions for House of Commons and Senate data.",
    achievements: [
      "Built ETL Pipeline and web-scraping algorithms using Python, BS4, and Selenium",
      "Automated pipeline using scheduled Azure Functions",
      "Developed comprehensive unit tests for reliable data collection"
    ]
  },
  "Labatt": {
    title: "Software Engineer Intern",
    company: "Labatt Brewing Company",
    location: "Toronto, ON, Canada",
    date: "May 2023 - September 2023",
    description: "Led automation initiatives for Procure to Pay (PTP) Freight Manual Costing Processes.",
    achievements: [
      "Automated end-to-end PTP Freight Manual Costing Processes reducing manual workload by 100%",
      "Developed automated data processing program using Python, Pandas, and Excel",
      "Reduced manual data reporting time by 50% with 100% accuracy",
      "Led Python workshop for 60-person Business Transformation Services team"
    ]
  }
};

const commands = {
  contact: () => {
    window.open("mailto:nicholasalexanderlam@gmail.com", "_blank").focus();
  },
  intro: () => {
    print(intro);
  },
  ls: () => {
    for (const project in projects) {
      print(project);
    }
  },
  cd: (project_name) => commands.project(project_name),
  projects: (project_name = "") => {
    if (project_name.length == 0) {
      commands.ls();
      return;
    }
    commands.project(project_name);
  },
  project: (project_name) => {
    if (!(project_name in projects)) {
      print(
        "Sorry, that project doesn't exist. If you think it's something I should work on, feel free to leave a suggestion for me using the contact command.\n\nTo get a list of all projects, type 'projects'."
      );
      return;
    }
    print(projects[project_name].description);
    print("Technologies used:");
    for (const tech of projects[project_name].stack) {
      print(` • ${tech}`);
    }
  },
  resume: () => {
    window.open("Nicholas_Lam.pdf", "_blank").focus();
    print("Opening in a new tab...");
  },
  git: (project_name) => {
    try {
      window.open(projects[project_name].link, "_blank").focus();
      print("Opening in a new tab...");
    } catch (e) {
      print("There is no GitHub or live link available for this project.");
    }
  },
  clear: () => {
    document.getElementById("terminal").innerText = "";
    print(version);
    print(asciiArt);
    print(intro);
  },
  echo: (text) => {
    print(text);
  },
  instagram: () => {
    window.open("https://www.instagram.com/nick._lam/", "_blank").focus();
    print("Opening Instagram in a new tab...");
  },
  help: () => {
    print("Available commands:");
    print(" • resume (r) – Open my resume.");
    print(" • linkedin (l) - Open my LinkedIn.");
    print(
      " • projects (p) project_name - A list of my projects if no name is provided. Otherwise, gives a detailed description of the project, including technologies used."
    );
    print(
      " • git (g) project_name - Open the GitHub page for the project, if it exists."
    );
    print(" • twitter (n) - Follow..me..on..Twitter!");
    print(" • contact (c) - Reach me via email.");
    print(" • clear (cl) - Clear the terminal window.");
    print(" • intro (i) - See the intro message again.");
    print(" • ver (v) - Display the version of NickShell.");
    print(" • help (h) - Display available commands.");
    print(" • skills (s) - View my technical skills.");
    print(" • exp (e) company_name - List all work experience or get details about a specific position. Example: exp Decagon.");
    print(" • work (w) - View my work history.");
  },
  ilysm: () => {
    print("I love you too :)");
  },
  ver: () => {
    print(version);
  },
  vim: () => {
    print("*screams with the fury of a thousand suns*");
  },
  nano: () => {
    print("vim better.");
  },
  emacs: () => {
    print("vim better.");
  },
  whoami: () => {
    print("Hello, Sir (are you Harrison?).");
  },
  helloworld: () => {
    print("Hello, World!");
  },
  skills: () => {
    print("Technical Skills:\n");
    print("AI:");
    print(" • LLM agents, tool calling, evals & hill-climbing, vector search, RAG, voice AI\n");
    print("Languages:");
    print(" • Python, TypeScript, C++, C, Java, JavaScript, SQL, HTML & CSS, Docker\n");
    print("Skills:");
    print(" • React, Node.js, Express.js, TensorFlow, PostgreSQL, ClickHouse, MongoDB, Flask, Socket.io, Firebase, AWS, Azure, Next.js, WebSockets, Twilio/WebRTC, Genesys, GCP (Cloud Run, Cloud SQL), Terraform");
  },
  exp: (company_name = "") => {
    if (company_name.length == 0) {
      print("Work Experience:");
      print("Use these exact names with 'exp' command:\n");
      for (const job in experience) {
        print(` • ${job} - ${experience[job].company}`);
      }
      print("\nExample: exp Decagon");
      return;
    }
    
    if (!(company_name in experience)) {
      print("That position doesn't exist in my work history. Type 'exp' to see all positions and their exact names.");
      return;
    }
    
    const job = experience[company_name];
    print(`${job.title} at ${job.company}`);
    print(`${job.location}`);
    print(`${job.date}\n`);
    print(job.description + "\n");
    if (job.achievements.length > 0) {
      print("Key Achievements:");
      for (const achievement of job.achievements) {
        print(` • ${achievement}`);
      }
    }
  },
  work: () => {
    print("Work Experience:");
    print("Type 'exp <company_name>' to learn more about a specific role.\n");
    for (const job in experience) {
      const exp = experience[job];
      print(` • ${exp.company} (${exp.date})`);
      print(`   ${exp.title} - ${exp.location}\n`);
    }
  },
  linkedin: () => {
    window.open("https://linkedin.com/in/n-a-l", "_blank").focus();
    print("Opening LinkedIn in a new tab...");
  },
  twitter: () => {
    window.open("https://x.com/nick_lam_93", "_blank").focus();
    print("Opening Twitter in a new tab...");
  }
};

const aliases = {
  r: "resume",
  l: "linkedin",
  p: "projects",
  g: "git",
  c: "contact",
  cl: "clear",
  i: "intro",
  v: "ver",
  h: "help",
  w: "work",
  e: "exp",
  t: "twitter",
  s: "skills"
};

function handleCommand(input) {
  const args = input.trim().split(" ");
  const cmd = args[0].toLowerCase();
  const actualCmd = aliases[cmd] || cmd;
  
  if (actualCmd in commands) {
    args.shift();
    commands[actualCmd](...args);
  } else {
    print(`'${cmd}' is not recognized as a command. Type 'help' to see available commands.`);
  }
}

function print(text, command = "") {
  const terminal = document.getElementById("terminal");
  const pre = document.createElement("pre");
  const span = document.createElement("span");

  pre.innerText = text;
  pre.style.whiteSpace = "pre-wrap";

  span.style.color = "#0f0";
  span.innerText = command;
  pre.appendChild(span);

  terminal.appendChild(pre);
  terminal.scrollTop = terminal.scrollHeight;
}

function resizeTerminal() {
  const windowHeight = window.innerHeight;
  const promptContainerHeight =
    document.getElementById("prompt-container").offsetHeight;
  const inputContainerHeight =
    document.getElementById("input-container").offsetHeight;
  const terminal = document.getElementById("terminal");
  const inputContainer = document.getElementById("input-container");

  terminal.style.height = `${
    windowHeight - promptContainerHeight - inputContainerHeight
  }px`;
  terminal.style.paddingBottom = `${promptContainerHeight - 10}px`;
  inputContainer.style.top = `${terminal.offsetHeight}px`;
}

resizeTerminal();
window.addEventListener("resize", resizeTerminal);

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("input");
  const prompt = document.getElementById("prompt");
  print(version);
  print(asciiArt);
  print(intro);

  input.focus();
  prompt.innerText = `${directory}>`;

  document.addEventListener("click", (event) => {
    if (!prompt.contains(event.target)) {
      input.focus();
    }
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      const command = input.innerText.trim();
      input.innerText = "";
      print(`${prompt.innerText}`, ` ${command}`);
      handleCommand(command);
      prevCommands.push(command);
      commandPlace = -1;
      prompt.innerText = `${directory}>`;
      input.scrollIntoView({
        behavior: "smooth",
        block: "end",
        inline: "nearest",
      });
    }

    if (event.key === "ArrowUp") {
      if (commandPlace <= 0) {
        commandPlace = prevCommands.length - 1;
      } else {
        commandPlace -= 1;
      }
      input.innerText = prevCommands[commandPlace];
    }

    if (event.key === "ArrowDown") {
      if (commandPlace >= prevCommands.length - 1) {
        commandPlace = 0;
      } else {
        commandPlace += 1;
      }
      input.innerText = prevCommands[commandPlace];
    }
  });
});
