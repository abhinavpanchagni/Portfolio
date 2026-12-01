export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  summary: string;
  problem: string;
  approach: string;
  verification: string;
  features: string[];
  stack: string[];
  repo: string;
  source: string;
  sourceLabel: string;
  demo: {
    title: string;
    action: string;
    example: string;
    stages: { name: string; text: string }[];
  };
};

export const projects: Project[] = [
  {
    slug: "spaceintel",
    name: "SpaceIntel",
    subtitle: "RAG-based space research platform",
    category: "AI & retrieval",
    summary:
      "A research platform that turns questions about space missions into answers grounded in mission documents.",
    problem:
      "Mission documents use specialist terminology. A question can describe the right concept without sharing the exact words of the passage that answers it.",
    approach:
      "SpaceIntel pairs BM25 keyword search with vector retrieval, then reranks the candidate passages before passing context to the language model. A FastAPI backend streams the answer and its sources to the interface.",
    verification:
      "The streaming route ties JWT authentication, per-user rate limits and cached responses into the retrieval path. The repository shows where each check happens and how the response carries its sources.",
    features: [
      "BM25 and vector retrieval",
      "Contextual reranking",
      "Source-grounded responses",
      "WebSocket streaming",
      "JWT authentication",
      "Redis caching and API rate limiting",
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Qdrant",
      "Docker Compose",
      "Next.js",
    ],
    repo: "https://github.com/abhinavpanchagni/SpaceIntel",
    source:
      "https://github.com/abhinavpanchagni/SpaceIntel/blob/main/spaceintel-backend/app/routes/stream.py",
    sourceLabel: "Read the streaming route",
    demo: {
      title: "Retrieval pipeline",
      action: "Run query",
      example: "How is the sample orbiter powered?",
      stages: [
        {
          name: "Query",
          text: "A reader asks how the sample orbiter gets power.",
        },
        {
          name: "Retrieve",
          text: "Keyword and vector search find passages on solar arrays, power storage and orbit design.",
        },
        {
          name: "Rerank",
          text: "The passage about the solar array moves ahead of a general description of the orbit.",
        },
        {
          name: "Generate",
          text: "The model receives the question and the selected passage as context.",
        },
        {
          name: "Cite",
          text: "The sample orbiter draws power from its solar array. Source · illustrative mission note, §2.",
        },
      ],
    },
  },
  {
    slug: "pausepay",
    name: "PausePay",
    subtitle: "Context-aware payment security system",
    category: "Security & machine learning",
    summary:
      "A fraud-prevention prototype that checks a payment against the conversation that prompted it.",
    problem:
      "A payment request can look ordinary in isolation. A preceding message may reveal an unfamiliar payee, pressure to act quickly or another reason to pause.",
    approach:
      "Modular FastAPI endpoints analyze messages and correlate them with a payment identifier. The system evaluates contextual signals and returns a security alert with the evidence behind its assessment.",
    verification:
      "The project documents 39 backend tests, including an end-to-end check from message analysis to payment evaluation. The API tests also cover unknown payees, duplicate requests and recorded decisions.",
    features: [
      "Payment and message correlation",
      "Suspicious transaction detection",
      "Evidence-based security alerts",
      "Machine learning integration",
      "Modular REST APIs",
      "39 documented backend tests",
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "Scikit-learn",
      "Pytest",
      "Next.js",
    ],
    repo: "https://github.com/abhinavpanchagni/Pause-Pay",
    source:
      "https://github.com/abhinavpanchagni/Pause-Pay/blob/main/backend/tests/test_api_flow.py",
    sourceLabel: "Read the API flow tests",
    demo: {
      title: "Context analysis",
      action: "Check payment",
      example: "₹2,400 to a new recipient",
      stages: [
        {
          name: "Request",
          text: "A simulated payment requests ₹2,400 for a first-time recipient.",
        },
        {
          name: "Match",
          text: "The recipient matches a payment identifier in an earlier sample message.",
        },
        {
          name: "Assess",
          text: "The message asks for immediate payment. Urgency and the unfamiliar recipient are evaluated together.",
        },
        {
          name: "Alert",
          text: "Review before paying. Evidence · urgent language in the preceding message and a first-time recipient.",
        },
      ],
    },
  },
];
