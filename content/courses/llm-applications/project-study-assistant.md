## The project

Build an **AI study assistant API** for this learning platform. It is a portfolio-quality project that exercises everything in the course.

### Features

1. `POST /lessons/{slug}/ask`: answer a student's question about a lesson, grounded in the lesson's Markdown, streaming the response. If the lesson does not cover the question, say so.
2. `POST /lessons/{slug}/quiz`: generate a structured multiple-choice quiz (validated with Pydantic) and cache it per lesson version.
3. `POST /lessons/{slug}/explain-error`: given a code snippet and error message from an exercise, explain the likely cause without giving away the full solution.
4. Per-user rate limiting and a daily token budget.
5. Logging of tokens, latency and cost per call.

## Suggested architecture

```text
FastAPI app
  routes/       HTTP endpoints, auth, validation, SSE
  services/     prompt building and model calls
  prompts/      versioned prompt templates
  content/      loads lesson Markdown from this repository's content/ folder
  storage/      PostgreSQL (conversations, quiz cache, usage) and Redis (rate limits)
```

## Starter: the ask endpoint

```python
import json
from pathlib import Path

import anthropic
from fastapi import FastAPI, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

client = anthropic.Anthropic()
MODEL = "claude-opus-5-5"
CONTENT = Path("content/courses")

SYSTEM = """You are a study assistant on a learning platform for software and AI engineers.
Answer questions about the lesson provided. Base your answer on the lesson; you may add
brief general knowledge if it helps, but say when you are going beyond the lesson.
If the question is unrelated to the lesson, say so politely and suggest what to ask instead.
Keep answers under 200 words unless the student asks for more detail. Use short code examples."""

app = FastAPI()

class Ask(BaseModel):
    question: str = Field(min_length=3, max_length=2000)

def load_lesson(course: str, lesson: str) -> str:
    path = CONTENT / course / f"{lesson}.md"
    if not path.is_file():
        raise HTTPException(404, "lesson not found")
    return path.read_text(encoding="utf-8")

@app.post("/courses/{course}/lessons/{lesson}/ask")
def ask(course: str, lesson: str, body: Ask):
    text = load_lesson(course, lesson)

    def events():
        with client.messages.stream(
            model=MODEL,
            max_tokens=2048,
            system=SYSTEM,
            messages=[{
                "role": "user",
                "content": f"<lesson>\n{text}\n</lesson>\n\n<question>\n{body.question}\n</question>",
            }],
        ) as stream:
            for chunk in stream.text_stream:
                yield f"data: {json.dumps({'text': chunk})}\n\n"
            usage = stream.get_final_message().usage
            yield f"data: {json.dumps({'done': True, 'output_tokens': usage.output_tokens})}\n\n"

    return StreamingResponse(events(), media_type="text/event-stream")
```

> **Warning:** `course` and `lesson` come from the URL. Validate them against the course manifest (or a strict slug pattern) before building a file path, or an attacker could request `../../secrets`.

## Milestones

1. Ask endpoint working locally with streaming.
2. Quiz endpoint with structured output and caching.
3. Rate limiting, budgets and usage logging.
4. A set of 20 test questions per endpoint with expected behaviors, run as a script before every prompt change (a first eval).
5. Dockerize and deploy; add a small React UI.

## What to put in your README

The problem, an architecture diagram, how you designed and tested prompts, your eval results, cost per request, and what you would improve next. Hiring managers care about these decisions as much as the code.

## Exercises

1. Complete milestones 1 to 3.
2. Write the 20-question test set and record how often answers are correct and grounded.
3. Deploy the API and share a short demo video in your portfolio.
