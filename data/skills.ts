type SkillIcon = "database" | "api" | "socket" | "key" | "compass" | "team" | "mic" | "adapt" | "analysis";

type Skill = { name: string; detail: string } & (
  | { logo: string }
  | { icon: SkillIcon }
);

export type SkillGroup = {
  name: string;
  items: Skill[];
};

export const skills: SkillGroup[] = [
  {
    name: "Programming languages",
    items: [
      { name: "Python", logo: "python", detail: "Write backend services, automate tasks and prototype machine learning workflows." },
      { name: "Java", logo: "java", detail: "Model applications with classes, interfaces and a statically typed JVM runtime." },
      { name: "Kotlin", logo: "kotlin", detail: "Express application logic with null-safe types and concise JVM code." },
      { name: "C", logo: "c", detail: "Work directly with pointers, memory and low-level data structures." },
      { name: "JavaScript", logo: "javascript", detail: "Respond to browser events and coordinate asynchronous requests." },
      { name: "TypeScript", logo: "typescript", detail: "Make data shapes explicit and catch type errors before code runs." },
      { name: "SQL", icon: "database", detail: "Join related data and aggregate records to answer questions." },
    ],
  },
  {
    name: "Frameworks",
    items: [
      { name: "FastAPI", logo: "fastapi", detail: "Expose Python functions as HTTP endpoints with validated inputs." },
      { name: "Flask", logo: "flask", detail: "Build lightweight Python services around routes and request handlers." },
      { name: "Next.js", logo: "nextjs", detail: "Build React applications with routing and server-rendered pages." },
      { name: "Node.js", logo: "nodejs", detail: "Run event-driven JavaScript services outside the browser." },
    ],
  },
  {
    name: "Web technologies",
    items: [
      { name: "HTML", logo: "html5", detail: "Give pages meaningful structure with headings, forms and landmarks." },
      { name: "CSS", logo: "css3", detail: "Shape responsive layouts, visual states and motion across screen sizes." },
      { name: "REST APIs", icon: "api", detail: "Connect clients and services through resources, HTTP methods and status codes." },
      { name: "WebSockets", icon: "socket", detail: "Keep a two-way connection open for live updates between devices." },
      { name: "JWT", icon: "key", detail: "Carry verifiable identity claims between a client and a service." },
    ],
  },
  {
    name: "Databases",
    items: [
      { name: "PostgreSQL", logo: "postgresql", detail: "Keep related records consistent with constraints and transactions." },
      { name: "Microsoft SQL Server", logo: "microsoftsqlserver", detail: "Query relational data and write stored procedures with T-SQL." },
      { name: "Redis", logo: "redis", detail: "Keep frequently accessed values in memory for fast reads." },
      { name: "Supabase", logo: "supabase", detail: "Connect applications to hosted PostgreSQL, authentication and storage." },
    ],
  },
  {
    name: "Development tools",
    items: [
      { name: "Docker", logo: "docker", detail: "Package a service and its dependencies into a reproducible container." },
      { name: "Git", logo: "git", detail: "Track changes, work on branches and merge revisions." },
      { name: "GitHub", logo: "github", detail: "Review code, discuss issues and collaborate through pull requests." },
      { name: "Pytest", logo: "pytest", detail: "Check Python behavior with assertions, fixtures and parameterized tests." },
    ],
  },
  {
    name: "Platforms",
    items: [
      { name: "AWS Cloud", logo: "amazonwebservices", detail: "Run workloads using cloud compute, networking and storage." },
      { name: "Linux", logo: "linux", detail: "Manage processes, permissions and services from the shell." },
      { name: "Windows", logo: "windows11", detail: "Develop and troubleshoot applications with Windows and PowerShell." },
    ],
  },
  {
    name: "Professional skills",
    items: [
      { name: "Leadership", icon: "compass", detail: "Set a direction and help a team make decisions together." },
      { name: "Team Management", icon: "team", detail: "Coordinate ownership, priorities and handoffs across a project." },
      { name: "Public Speaking", icon: "mic", detail: "Explain technical decisions to an audience and make room for questions." },
      { name: "Adaptability", icon: "adapt", detail: "Adjust an approach when requirements or evidence change." },
      { name: "Analytical Skills", icon: "analysis", detail: "Break a problem into testable parts and compare possible explanations." },
    ],
  },
];
