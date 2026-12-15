## Why chunk?

Documents are usually too long to embed as one vector: a single vector for a whole lesson blurs many topics together, and you would have to send the whole document to the model. Instead, split documents into **chunks**, embed each, and retrieve only the relevant pieces.

Chunking quality has a large effect on RAG quality. Chunks that are too small lose context ("it" without knowing what "it" is); chunks that are too large dilute relevance and waste tokens.

## Strategies

| Strategy                | How                                                           | Good for                              |
| ----------------------- | ------------------------------------------------------------- | ------------------------------------- |
| Fixed size with overlap | Every N tokens, overlapping M tokens                          | Uniform plain text; a simple baseline |
| Recursive splitting     | Split by paragraphs, then sentences, until under a size limit | General prose                         |
| Structure-aware         | Split on headings, list items, code blocks, table rows        | Markdown, HTML, documentation, code   |
| Semantic                | Split where embedding similarity between sentences drops      | Long unstructured text                |

For documentation like this curriculum, **structure-aware** chunking by heading is a strong default.

```python
import re

def chunk_markdown(md: str, max_chars: int = 2000) -> list[dict]:
    chunks, heading, buf = [], None, []

    def flush():
        text = "\n".join(buf).strip()
        if text:
            chunks.append({"heading": heading, "content": text})

    for line in md.splitlines():
        m = re.match(r"^(#{2,3})\s+(.*)", line)
        if m:
            flush()
            heading, buf = m.group(2), []
        else:
            buf.append(line)
            if sum(len(l) for l in buf) > max_chars:   # very long section: split it
                flush()
                buf = []
    flush()
    return chunks
```

A real implementation should also avoid splitting inside code blocks and tables.

## Adding context to chunks

A chunk such as "Run it with `--force` only when..." is ambiguous on its own. Improve retrieval by prepending context before embedding:

```text
Course: Developer Tools and Workflow
Lesson: Git fundamentals
Section: Undoing things

<chunk text>
```

A more powerful variant asks an LLM to write a one-sentence description situating each chunk within its document, and embeds that together with the chunk. Prompt caching makes this affordable, since the full document is the same for every chunk.

## Choosing sizes

Typical starting points: 200 to 800 tokens per chunk, with 10% to 20% overlap for fixed-size chunking. Then **measure**: build a small set of questions with known relevant passages and compare retrieval quality across chunking settings (the evaluating RAG lesson).

## Exercises

1. Chunk all lessons in this curriculum by heading and report the distribution of chunk sizes. Handle code blocks correctly.
2. Compare retrieval on 10 test questions using (a) fixed 500-character chunks and (b) heading-based chunks with lesson and section titles prepended.
3. Implement LLM-generated chunk context for one course and measure whether retrieval improves.
