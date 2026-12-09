export const projects = [
  {
    id: 1,
    key: "tenant",
    title: "CA Tenant Rights RAG",
    description:
      "Makes California tenant law accessible in plain English. Describe your situation and get a cited AI-generated answer, pulled from the actual Civil Code via ChromaDB vector search and synthesized by a Groq LLM at query time.",
    stack: "Python · FastAPI · ChromaDB · Sentence Transformers · Groq · React · GitHub Actions",
    github: "https://github.com/RichardGabelman/ca-tenant-law-rag",
    live: "https://calitenantrights.richardgabelman.com",
  },
  {
    id: 2,
    key: "whiteboard",
    title: "Real-Time Whiteboard",
    description:
      "Collaborative canvas with live cursors and sticky notes. Redis pub/sub keeps multiple server instances in sync; PostgreSQL persists board state across sessions.",
    stack: "React · Node.js · Socket.io · Redis · PostgreSQL · Docker · GitHub Actions",
    github: "https://github.com/RichardGabelman/real-time-whiteboard",
    live: "https://whiteboard.richardgabelman.com",
  },
  {
    id: 3,
    key: "devthreads",
    title: "DevThreads",
    description:
      "Social platform where developers share projects and follow each other's work. GitHub OAuth, nested threads, and an integration test suite covering auth and social graph operations.",
    stack: "React · Express · Prisma · PostgreSQL · Vitest · GitHub OAuth · GitHub Actions",
    github: "https://github.com/RichardGabelman/social-network-fullstack",
    live: "https://devthreads.richardgabelman.com",
  },
  {
    id: 4,
    key: "wikipedia",
    title: "Wikipedia Traverse",
    description:
      "Beam search that navigates Wikipedia's link graph toward a target article using spaCy word vector similarity to score candidates at each hop.",
    stack: "Python · spaCy · BeautifulSoup",
    github: "https://github.com/RichardGabelman/wikipedia-traverse",
    live: null,
  },
  {
    id: 5,
    key: "rhythm",
    title: "while (rhythm) { dance(); }",
    description:
      "2D rhythm game prototype built in Unity. Hit notes timed to music with real-time visual feedback. Won 2nd place in a class competition.",
    stack: "Unity · C#",
    github: "https://github.com/RichardGabelman/when-rhythm-dance-",
    live: null,
  },
];
