## Context is a scarce resource

Agents accumulate context quickly: every tool call and result is appended to the conversation. Long contexts cost more, run slower, and can degrade quality as important details get lost among irrelevant ones. **Context engineering** is the practice of deciding what the model sees at each step.

## Short-term: managing the working context

- **Lean tool results**: return summaries, IDs and the fields that matter, with a way to fetch details on demand, rather than whole documents or full API payloads.
- **Clearing old tool results**: once a large result has been used, replace it with a short note. Some APIs offer context editing features that do this automatically.
- **Compaction**: when the conversation approaches a limit, summarize it (decisions made, current state, open questions) and continue from the summary. Some APIs provide server-side compaction.
- **Sub-agents**: delegate a large reading task to a separate model call with a fresh context, and bring back only its conclusion.

## Long-term: memory across sessions

Models remember nothing between conversations. Products build memory explicitly:

| Kind               | Example                                                | Implementation                                               |
| ------------------ | ------------------------------------------------------ | ------------------------------------------------------------ |
| User profile facts | "Prefers Python examples; goal is an AI engineer role" | Structured records the app loads into the system prompt      |
| Episodic memory    | Summaries of past sessions                             | Stored summaries, retrieved by recency or similarity         |
| Knowledge / notes  | Things the agent learned about a codebase              | Files or a database the agent reads and writes through tools |

A simple, effective pattern is a **memory tool**: the agent can read and write notes (for example Markdown files) and is instructed to check them at the start of a task and update them when it learns something durable.

```python
memory_tools = [
    {"name": "read_notes", "description": "Read your saved notes about this student.", "input_schema": {"type": "object", "properties": {}}},
    {"name": "save_note", "description": "Save a short, durable fact about this student's goals or preferences.",
     "input_schema": {"type": "object", "properties": {"note": {"type": "string"}}, "required": ["note"]}},
]
```

## Memory risks

- **Privacy**: tell users what is remembered, and let them view and delete it. Do not store sensitive data you do not need.
- **Staleness**: old memories become wrong. Timestamp them and prefer recent ones.
- **Poisoning**: text from untrusted sources written into memory can carry injected instructions into future sessions. Store facts, not instructions, and treat memory as data.

## Exercises

1. Give your learning-path agent a notes memory and verify it remembers a student's goal across two separate sessions.
2. Implement compaction for a long agent run: when tokens exceed a threshold, summarize and continue. Compare final answer quality with and without it on a long task.
3. Change a tool that returns full lesson text to return a short summary plus a `read_section` tool. Measure tokens saved.
