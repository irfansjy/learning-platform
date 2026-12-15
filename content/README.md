# Curriculum content

Lesson content for the learning platform. The file format (tracks.json, course.json, lesson Markdown) is described in `docs/content-format.md` and checked by `npm run content:check`.

## Tracks

Both tracks share five foundation courses, then split, and both end with Career Launch.

| Order | Software Engineer                   | AI Engineer                         |
| ----- | ----------------------------------- | ----------------------------------- |
| 1     | Programming Foundations with Python | Programming Foundations with Python |
| 2     | Developer Tools and Workflow        | Developer Tools and Workflow        |
| 3     | Web Fundamentals                    | Data Structures and Algorithms      |
| 4     | Data Structures and Algorithms      | Databases and SQL                   |
| 5     | Databases and SQL                   | Math and Data for AI                |
| 6     | Frontend Development with React     | Machine Learning Fundamentals       |
| 7     | Backend Development with Node.js    | Deep Learning and Transformers      |
| 8     | Testing and Code Quality            | Building LLM Applications           |
| 9     | DevOps and Cloud Deployment         | RAG and Retrieval                   |
| 10    | Modern Engineering Practices        | AI Agents and Tool Use              |
| 11    | System Design                       | Evals and LLMOps                    |
| 12    | Career Launch                       | DevOps and Cloud Deployment         |
| 13    |                                     | Modern Engineering Practices        |
| 14    |                                     | Career Launch                       |

There are 19 courses and 136 lessons in total. Modern Engineering Practices ties the earlier tool-focused courses into team habits (quality gates, CI, trunk-based development, feature flags, security and observability by default, ADRs, AI-assisted development, documentation) and links back to the deeper lessons. Python is the first language because it is the main language of AI work. The Software Engineer track moves to TypeScript from Web Fundamentals onward. The AI track uses Python throughout, with LLM examples written against the Claude API (Anthropic Python SDK).

## How the curriculum was shaped

The outline follows widely used 2026 roadmaps and hiring checklists. For AI engineers these cover programming and engineering fundamentals, ML foundations, LLM application development, RAG, agents and MCP, evaluation, deployment, and safety. For junior software engineers, employers now stress fundamentals alongside AI-assisted development and verification skills, testing and debugging, systems thinking, communication, and visible proof of work. Those emphases explain the dedicated lessons on AI coding assistants, reviewing AI-written code, and evals.

## Depth and known gaps

Every lesson has an explanation, code examples and three exercises. Lessons are concise introductions of about 300 to 700 words plus code, not exhaustive references. Known gaps to fill next:

- **No exercise solutions or quizzes yet.** Exercises are open-ended and do not have answer keys.
- **No diagrams or images.** Architecture and data-structure lessons would benefit most.
- **Thinnest lessons** (about 300 to 350 words): files-and-json, modules-and-packages, first-program, html-essentials, the-dom-and-events, styling-with-tailwind, branches-and-merging, sql-queries, stacks-and-queues, pandas-for-data-analysis, visualizing-data, pytorch-essentials.
- **Topics compressed into a single lesson or section** that deserve their own lessons: TypeScript (one lesson), dynamic programming (part of recursion), CNNs (one section of the training-loop lesson), Kubernetes (mentioned only), statistics for evals (one section).
- **Fast-moving details to review regularly:** model names and prices, the MCP specification version, and library versions (React Router, Tailwind CSS v4, Express 5, SDK method names).
