## What interviewers look for

System design interviews are open-ended conversations: "Design a URL shortener", "Design a chat app", "Design an AI customer support assistant". There is no single right answer. Interviewers evaluate how you:

- clarify ambiguous requirements,
- make reasonable estimates,
- propose a clear high-level design,
- go deep on the hard parts,
- discuss trade-offs honestly.

## A repeatable framework (about 45 minutes)

1. **Requirements (5 min)**: functional ("users can upload lessons, students can watch them") and non-functional (scale, latency, availability, consistency). Agree what is out of scope.
2. **Estimates (3 min)**: users, requests per second, storage, bandwidth. Only as precise as needed to drive decisions.
3. **API and data model (5 min)**: key endpoints and the main entities.
4. **High-level design (10 min)**: boxes and arrows: clients, load balancer, services, databases, caches, queues, external services. Walk through a request end to end.
5. **Deep dives (15 min)**: the interesting parts: scaling the hot path, data partitioning, failure handling, consistency.
6. **Wrap up (5 min)**: bottlenecks, what you would monitor, what you would do with more time.

Talk constantly, draw clearly, and state trade-offs: "I'll use a relational database because enrollments need transactions; if write volume grew 100 times we could shard by school ID."

## Worked sketch: an AI tutor for this platform

**Requirements**: students ask questions about a lesson and get grounded answers with citations; 100,000 daily users; responses start streaming within 2 seconds.

**High level**:

```text
Client --> API gateway --> Tutor service --> Retrieval (pgvector over lesson chunks)
                                       \--> LLM provider (streaming)
                                       \--> Conversation store (PostgreSQL)
Ingestion worker: lesson Markdown --> chunk --> embed --> vector index (on publish)
```

**Deep dives**: chunking and re-embedding when lessons change; streaming over server-sent events; per-user rate limits and cost budgets; caching answers to common questions; evaluation of answer quality; protection against prompt injection in user messages; fallback when the model provider is slow or down.

AI system design questions are increasingly common, especially for AI engineering roles. The RAG, agents and LLMOps courses give you the vocabulary.

## How to practice

- Study a few classic designs: URL shortener, news feed, chat, rate limiter, notification system, file storage, search autocomplete.
- Practice out loud with a timer and a whiteboard or drawing tool.
- Read engineering blogs from companies whose products you use.

## Exercises

1. Do a timed 45-minute design of a URL shortener, recording yourself, then review the recording against the framework.
2. Design a notification system that sends email, push and in-app notifications with user preferences and retries.
3. Complete the AI tutor design above: data model, API, failure modes and what you would monitor.
