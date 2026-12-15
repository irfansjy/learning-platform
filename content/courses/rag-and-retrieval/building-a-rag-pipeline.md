## Retrieval-augmented generation

**RAG** answers questions using information retrieved at query time, instead of relying on what the model memorized in training. It is the most common architecture in enterprise AI: support assistants, internal knowledge search, documentation chat, and the AI tutor for this platform.

```text
Offline (ingestion):  documents -> chunk -> embed -> vector store
Online (query):       question -> embed -> retrieve top-k chunks -> prompt with chunks -> model -> answer with citations
```

Benefits: up-to-date knowledge, answers grounded in your sources, citations users can check, and access control at retrieval time.

## A complete minimal pipeline

```python
import anthropic

client = anthropic.Anthropic()
MODEL = "claude-opus-5-5"

SYSTEM = """You answer questions for students of a software and AI engineering curriculum.
Use only the numbered sources provided. Cite sources inline like [1] or [2].
If the sources do not contain the answer, say you could not find it in the course material
and suggest a related topic to search for. Do not invent citations."""

def answer(question: str, k: int = 5) -> str:
    hits = search(question, k=k)            # from the vector database lesson
    sources = "\n\n".join(
        f'<source id="{i + 1}" lesson="{h.course_slug}/{h.lesson_slug}" section="{h.heading}">\n{h.content}\n</source>'
        for i, h in enumerate(hits)
    )
    response = client.messages.create(
        model=MODEL,
        max_tokens=2048,
        system=SYSTEM,
        messages=[{
            "role": "user",
            "content": f"<sources>\n{sources}\n</sources>\n\n<question>{question}</question>",
        }],
    )
    return "".join(b.text for b in response.content if b.type == "text")
```

Return the source list to the client alongside the answer, so the UI can render citations as links to the lessons.

> **Tip:** Some model APIs offer built-in citation features where you pass documents directly and get back answers with precise, verifiable citations. Use them when available rather than parsing `[1]` markers yourself.

## Improving each stage

**Query side**

- **Query rewriting**: turn a conversational follow-up ("what about for Python?") into a standalone query using the chat history.
- **Multiple queries**: generate a few paraphrases and merge results.
- **Routing**: decide whether retrieval is needed at all, and from which index.

**Retrieval side**

- Hybrid keyword plus semantic search, and reranking (next lesson).
- Metadata filters (course, level, permissions).
- Tune `k`: too few misses information, too many adds noise and cost.

**Generation side**

- Clear instructions to rely on sources and admit gaps.
- Order sources by relevance; deduplicate near-identical chunks.
- Ask for citations and validate that cited IDs exist.

## Agentic retrieval

Instead of a fixed retrieve-then-answer pipeline, you can give the model a `search_course_material` **tool** and let it search repeatedly, refining queries until it has enough information. This handles multi-part questions better, at the cost of more latency and tokens. The agents course covers tool use.

## Long context vs RAG

Modern models accept very long contexts. If your entire knowledge base fits comfortably (for example one course), sending it whole with prompt caching can be simpler and more accurate than retrieval. RAG wins when knowledge is large, changes frequently, or needs per-user access control.

## Exercises

1. Build the full pipeline over this curriculum: ingest, retrieve, answer with citations rendered as lesson links.
2. Add query rewriting for follow-up questions in a multi-turn chat.
3. Compare answers from your RAG pipeline and from sending one entire course as context, on 10 questions about that course. Which is more accurate, and at what cost?
